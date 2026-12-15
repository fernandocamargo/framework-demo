// Exhaustive Product Editor & Catalogue concurrency/outcome matrix under DST.
// Verifies backend contract outcomes + explicit concurrency barriers (double-submit, out-of-order).

import type { Page } from "@playwright/test";

import { expect, test } from "./fixture.ts";

const rows = (page: Page) =>
  page
    .getByRole("list", { exact: true, name: "Products" })
    .getByRole("listitem");

const signInAsAdmin = async (page: Page, baseURL: string) => {
  await page
    .context()
    .addCookies([
      { name: "demoAccount", url: `${baseURL}/api`, value: "emilys" },
    ]);
};

test.describe("DST: Product Editor & Catalogue outcome matrix", () => {
  test("400, 403, 500, abort, and malformed 200 on PATCH preserve draft without leaking raw errors", async ({
    invariants,
    page,
    sim,
  }) => {
    await signInAsAdmin(page, sim.baseURL);

    const outcomes = [
      {
        body: { message: "Save refused." },
        kind: "status" as const,
        status: 400,
      },
      { body: { message: "Forbidden." }, kind: "status" as const, status: 403 },
      {
        body: { message: "Simulated server failure." },
        kind: "status" as const,
        status: 500,
      },
      { kind: "abort" as const },
      { kind: "malformed" as const, raw: "{bad-json", status: 200 },
    ];

    await page.goto(`${sim.baseURL}/products/1/edit?q=lamp`);

    const editor = page.getByRole("dialog", {
      exact: true,
      name: "Edit product",
    });

    await editor
      .getByRole("textbox", { exact: true, name: "Title" })
      .fill("Draft lamp under faults");

    const save = editor.getByRole("button", {
      exact: true,
      name: "Save product",
    });

    for (const outcome of outcomes) {
      sim.clearRules();
      sim.on({ method: "PATCH", path: "/api/products/1" }, outcome);
      await save.click();
      await expect(editor.getByRole("alert")).toBeVisible();
      await expect(
        editor.getByRole("textbox", { exact: true, name: "Title" }),
      ).toHaveValue("Draft lamp under faults");
      await invariants.assertQuiescent({ role: "admin" });
    }

    // Next attempt succeeds cleanly and closes the dialog preserving ?q=lamp.
    sim.clearRules();
    await save.click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page).toHaveURL(/\/products\?q=lamp$/);
    await expect(
      rows(page).filter({ hasText: "Draft lamp under faults" }),
    ).toBeVisible();
    await invariants.assertQuiescent({ role: "admin" });
  });

  test("slow PATCH barrier suppresses duplicate submits and keeps focus on Save", async ({
    invariants,
    page,
    sim,
  }) => {
    await signInAsAdmin(page, sim.baseURL);
    const patchBarrier = sim.hold({ method: "PATCH", path: "/api/products/1" });

    await page.goto(`${sim.baseURL}/products/1/edit?q=lamp`);

    const editor = page.getByRole("dialog", {
      exact: true,
      name: "Edit product",
    });

    await editor
      .getByRole("textbox", { exact: true, name: "Title" })
      .fill("Barrier-guarded lamp");

    const save = editor.getByRole("button", {
      exact: true,
      name: "Save product",
    });

    await save.focus();
    await page.keyboard.press("Enter");
    await patchBarrier.arrived;

    await expect(save).toHaveAttribute("data-pending", "true");
    await expect(save).toBeFocused();

    await page.keyboard.press("Enter");
    expect(patchBarrier.count()).toBe(1);

    patchBarrier.release();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    expect(sim.requestsFor("PATCH", "/api/products/1")).toHaveLength(1);
    await expect(
      rows(page).filter({ hasText: "Barrier-guarded lamp" }),
    ).toBeVisible();
    await invariants.assertQuiescent({ role: "admin" });
  });

  test("out-of-order search barrier: stale lamp response arriving after desk never overwrites desk", async ({
    invariants,
    page,
    sim,
  }) => {
    await page.goto(`${sim.baseURL}/products`);
    await expect(rows(page)).toHaveCount(12);

    // Hold the older search (`q=lamp`) while letting the newer search (`q=desk`) resolve first.
    const staleSearch = sim.hold({
      method: "GET",
      pattern: /\/api\/products\/search\?.*q=lamp/u,
    });

    const searchbox = page.getByRole("searchbox", { name: "Search products" });
    await searchbox.fill("lamp");
    await searchbox.press("Enter");
    await staleSearch.arrived;

    // Trigger newer search while stale `lamp` request is still in-flight.
    await searchbox.fill("desk");
    await searchbox.press("Enter");
    await expect(page).toHaveURL(/q=desk/);
    await expect(rows(page).filter({ hasText: "Desk" }).first()).toBeVisible();

    // Now release the stale `lamp` response AFTER `desk` already rendered.
    staleSearch.release();
    await invariants.assertQuiescent({ role: "guest" });

    // UI must still display `desk`, never overwritten by stale `lamp`.
    await expect(page).toHaveURL(/q=desk/);
    await expect(rows(page).filter({ hasText: "Desk" }).first()).toBeVisible();
    await expect(rows(page).filter({ hasText: "Lamp A" })).toHaveCount(0);
  });
});
