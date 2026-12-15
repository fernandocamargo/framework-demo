import type { Page } from "@playwright/test";

import { pressPrimary } from "../fixtures/keyboard.ts";
import { expect, test } from "./fixture.ts";
import type { FaultOutcome } from "./simulator.ts";

const accounts = { admin: "emilys", moderator: "oliviaw", user: "averyp" };

const signIn = async (
  page: Page,
  baseURL: string,
  role: keyof typeof accounts,
) => {
  await page
    .context()
    .addCookies([
      { name: "demoAccount", url: `${baseURL}/api`, value: accounts[role] },
    ]);
};

const readFaults = [
  ["500", { kind: "status", status: 500 }],
  ["abort", { kind: "abort" }],
  ["malformed 200", { kind: "malformed", raw: "{bad-json", status: 200 }],
] as const satisfies readonly (readonly [string, FaultOutcome])[];

const writeFaults = [
  ["400", { kind: "status", status: 400 }],
  ["403", { kind: "status", status: 403 }],
  ...readFaults,
] as const satisfies readonly (readonly [string, FaultOutcome])[];

const productPath = "/api/products/1";

const bulk = (page: Page) =>
  page.getByRole("dialog", { exact: true, name: "Bulk price change" });

const deletion = (page: Page) =>
  page.getByRole("dialog", { exact: true, name: "Delete Lamp A?" });

const lamp = (page: Page) =>
  page
    .locator('[itemtype="https://schema.org/OfferCatalog"] > ul > li')
    .filter({ hasText: "Lamp A" });

const ledger = (page: Page) =>
  page.getByRole("region", { exact: true, name: "Order ledger" });

const preview = async (page: Page, percent: string) => {
  const dialog = bulk(page);

  await dialog
    .getByRole("combobox", { name: "Category" })
    .selectOption("lighting");
  await expect(
    dialog.getByRole("checkbox", { exact: true, name: "Lamp A" }),
  ).toBeChecked();
  await dialog.getByRole("checkbox", { exact: true, name: "Lamp B" }).uncheck();
  await dialog.getByRole("checkbox", { exact: true, name: "Lamp C" }).uncheck();
  await dialog
    .getByRole("button", { exact: true, name: "Next: the rule" })
    .click();
  await dialog
    .getByRole("combobox", { name: "Direction" })
    .selectOption("increase");
  await dialog.getByRole("spinbutton", { name: "By" }).fill(percent);
  await dialog
    .getByRole("button", { exact: true, name: "Next: preview" })
    .click();
};

test.describe("DST: Bulk Price outcome matrix", () => {
  for (const [label, outcome] of writeFaults) {
    test(`${label} rolls back the optimistic price and permits retry`, async ({
      invariants,
      page,
      sim,
    }) => {
      await signIn(page, sim.baseURL, "admin");
      const barrier = sim.hold({ method: "PATCH", path: productPath });

      await page.goto(`${sim.baseURL}/products/bulk-price?q=lamp`);
      await preview(page, "5");
      const dialog = bulk(page);

      await expect(lamp(page)).toContainText("$30.00");
      await dialog
        .getByRole("button", { exact: true, name: "Apply to 1" })
        .click();
      await barrier.arrived;
      await expect(lamp(page)).toContainText("$31.50");
      sim.on({ method: "PATCH", path: productPath }, outcome);
      barrier.release();

      await expect(dialog.getByRole("status")).toHaveText(
        "0 prices changed, 1 failed.",
      );
      const alert = dialog.getByRole("alert");

      await expect(alert).toBeVisible();
      await expect(alert).not.toContainText(
        /\{bad-json|Failed to fetch|Load failed|Unexpected token/i,
      );
      await expect(lamp(page)).toContainText("$30.00");
      await invariants.assertQuiescent({ role: "admin" });

      const failedWrites = sim.requestsFor("PATCH", productPath).length;

      sim.clearRules();
      await dialog
        .getByRole("button", { exact: true, name: "Try the 1 failed again" })
        .click();
      await expect(dialog.getByRole("status")).toHaveText("1 price changed.");
      await expect(dialog.getByRole("alert")).toHaveCount(0);
      await expect(lamp(page)).toContainText("$31.50");
      expect(sim.requestsFor("PATCH", productPath)).toHaveLength(
        failedWrites + 1,
      );
      await invariants.assertQuiescent({ role: "admin" });
    });
  }

  test("slow PATCH blocks Escape and duplicate submits", async ({
    invariants,
    page,
    sim,
  }) => {
    await signIn(page, sim.baseURL, "admin");
    const barrier = sim.hold({ method: "PATCH", path: productPath });

    await page.goto(`${sim.baseURL}/products/bulk-price?q=lamp`);
    await preview(page, "5");
    const dialog = bulk(page);

    const apply = dialog.getByRole("button", {
      exact: true,
      name: "Apply to 1",
    });

    await apply.focus();
    await page.keyboard.press("Enter");
    await barrier.arrived;
    await expect(
      dialog.getByRole("button", { exact: true, name: "Close" }),
    ).toBeDisabled();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Enter");
    await pressPrimary(page, "Enter");
    expect(barrier.count()).toBe(1);

    barrier.release();
    await expect(dialog.getByRole("status")).toHaveText("1 price changed.");
    expect(sim.requestsFor("PATCH", productPath)).toHaveLength(1);
    await invariants.assertQuiescent({ role: "admin" });
  });

  test("moderator cannot apply a change above 20%", async ({
    invariants,
    page,
    sim,
  }) => {
    await signIn(page, sim.baseURL, "moderator");
    await page.goto(`${sim.baseURL}/products/bulk-price`);
    await preview(page, "21");
    const dialog = bulk(page);

    await expect(dialog.getByRole("note")).toContainText(
      "You change prices by 20% at most.",
    );
    await expect(
      dialog.getByRole("button", { exact: true, name: "Apply to 1" }),
    ).toBeDisabled();
    await dialog.focus();
    await pressPrimary(page, "Enter");
    await invariants.assertQuiescent({ role: "moderator" });
    expect(sim.tape().filter((entry) => entry.method === "PATCH")).toHaveLength(
      0,
    );
  });

  for (const role of ["guest", "user"] as const) {
    test(`${role} cannot apply a bulk price change`, async ({
      invariants,
      page,
      sim,
    }) => {
      if (role === "user") await signIn(page, sim.baseURL, role);

      await page.goto(`${sim.baseURL}/products/bulk-price`);
      const dialog = bulk(page);

      await expect(dialog.getByRole("note")).toHaveText(
        "You are not granted price changes.",
      );
      await preview(page, "5");
      await expect(
        dialog.getByRole("button", { name: /^Apply to/ }),
      ).toHaveCount(0);
      await dialog.focus();
      await pressPrimary(page, "Enter");
      await invariants.assertQuiescent({ role });
      expect(
        sim.tape().filter((entry) => entry.method === "PATCH"),
      ).toHaveLength(0);
    });
  }
});

test.describe("DST: Product Delete outcome matrix", () => {
  for (const [label, outcome] of writeFaults) {
    test(`${label} keeps the dialog open and restores the product`, async ({
      invariants,
      page,
      sim,
    }) => {
      await signIn(page, sim.baseURL, "admin");
      sim.on({ method: "DELETE", path: productPath }, outcome);
      await page.goto(`${sim.baseURL}/products/1/delete?q=lamp`);
      const dialog = deletion(page);

      await expect(lamp(page)).toBeVisible();
      await dialog.getByRole("button", { exact: true, name: "Delete" }).click();
      await expect(dialog.getByRole("alert")).toContainText(
        "It was not deleted",
      );
      await expect(lamp(page)).toBeVisible();
      await expect(
        dialog.getByRole("button", { exact: true, name: "Try again" }),
      ).toBeEnabled();
      await invariants.assertQuiescent({ role: "admin" });

      await dialog.getByRole("button", { exact: true, name: "Cancel" }).click();
      await expect(dialog).toHaveCount(0);
      await expect(page).toHaveURL(/\/products\?q=lamp$/);
      await expect(lamp(page)).toBeVisible();
      await invariants.assertQuiescent({ role: "admin" });
    });
  }

  test("slow DELETE disables Cancel and Close while the row is removed optimistically", async ({
    invariants,
    page,
    sim,
  }) => {
    await signIn(page, sim.baseURL, "admin");
    const barrier = sim.hold({ method: "DELETE", path: productPath });

    await page.goto(`${sim.baseURL}/products/1/delete?q=lamp`);
    const dialog = deletion(page);

    await expect(lamp(page)).toBeVisible();
    await dialog.getByRole("button", { exact: true, name: "Delete" }).click();
    await barrier.arrived;
    await expect(lamp(page)).toHaveCount(0);
    await expect(
      dialog.getByRole("button", { exact: true, name: "Cancel" }),
    ).toBeDisabled();
    await expect(
      dialog.getByRole("button", { exact: true, name: "Close" }),
    ).toBeDisabled();

    barrier.release();
    await expect(dialog).toHaveCount(0);
    await expect(lamp(page)).toHaveCount(0);
    expect(sim.requestsFor("DELETE", productPath)).toHaveLength(1);
    await invariants.assertQuiescent({ role: "admin" });
  });

  test("moderator sees a disabled Delete and the permission note", async ({
    invariants,
    page,
    sim,
  }) => {
    await signIn(page, sim.baseURL, "moderator");
    await page.goto(`${sim.baseURL}/products/1/delete`);
    const dialog = deletion(page);

    await expect(dialog.getByRole("note")).toContainText(
      "permission you do not have",
    );
    await expect(
      dialog.getByRole("button", { exact: true, name: "Delete" }),
    ).toBeDisabled();
    await invariants.assertQuiescent({ role: "moderator" });
    expect(
      sim.tape().filter((entry) => entry.method === "DELETE"),
    ).toHaveLength(0);
  });

  test("guest is prompted to sign in before deleting", async ({
    invariants,
    page,
    sim,
  }) => {
    await page.goto(`${sim.baseURL}/products/1/delete`);
    const dialog = deletion(page);

    await dialog.getByRole("button", { exact: true, name: "Delete" }).click();
    await expect(dialog.getByRole("note")).toContainText("Sign in to delete");
    await invariants.assertQuiescent({ role: "guest" });
    expect(
      sim.tape().filter((entry) => entry.method === "DELETE"),
    ).toHaveLength(0);
  });
});

test.describe("DST: Orders outcome matrix", () => {
  for (const [label, outcome] of readFaults) {
    test(`${label} on the ledger read recovers through the Orders boundary`, async ({
      invariants,
      page,
      sim,
    }) => {
      await signIn(page, sim.baseURL, "admin");
      sim.on({ method: "GET", path: "/api/carts" }, outcome);
      await page.goto(`${sim.baseURL}/orders`);

      const failure = page
        .getByRole("alert")
        .filter({ hasText: "The orders could not be read." });

      await expect(failure).toBeVisible();
      await invariants.assertQuiescent({ role: "admin" });
      sim.clearRules();
      await failure
        .getByRole("button", { exact: true, name: "Try again" })
        .click();
      await expect(failure).toHaveCount(0);
      await expect(ledger(page).getByRole("status")).toHaveText("40 orders");
      await invariants.assertQuiescent({ role: "admin" });
    });

    test(`${label} on the order detail read recovers through the alertdialog`, async ({
      invariants,
      page,
      sim,
    }) => {
      await signIn(page, sim.baseURL, "admin");
      sim.on({ method: "GET", path: "/api/carts/12" }, outcome);
      await page.goto(`${sim.baseURL}/orders/12`);
      const failure = page.getByRole("alertdialog");

      await expect(failure).toContainText("The order could not be read");
      await invariants.assertQuiescent({ role: "admin" });
      sim.clearRules();
      await failure
        .getByRole("button", { exact: true, name: "Try again" })
        .click();
      await expect(failure).toHaveCount(0);
      await expect(
        page.getByRole("dialog", { exact: true, name: "Order 12" }),
      ).toContainText("Alex Reed");
      await invariants.assertQuiescent({ role: "admin" });
    });
  }

  test("moderator can read the ledger but cannot request order details", async ({
    invariants,
    page,
    sim,
  }) => {
    await signIn(page, sim.baseURL, "moderator");
    await page.goto(`${sim.baseURL}/orders`);
    await expect(ledger(page).getByRole("status")).toHaveText("40 orders");
    await page.goto(`${sim.baseURL}/orders/12`);
    await expect(page.getByRole("dialog")).toContainText(
      "Only admins can read an order’s details.",
    );
    await invariants.assertQuiescent({ role: "moderator" });
    expect(sim.requestsFor("GET", "/api/carts/12")).toHaveLength(0);
  });

  for (const role of ["guest", "user"] as const) {
    test(`${role} cannot request the orders ledger`, async ({
      invariants,
      page,
      sim,
    }) => {
      if (role === "user") await signIn(page, sim.baseURL, role);

      await page.goto(`${sim.baseURL}/orders`);
      await expect(
        page.getByText(
          role === "guest"
            ? "You do not have permission to read orders."
            : "Your account cannot read orders. Ask an admin.",
        ),
      ).toBeVisible();
      await expect(ledger(page)).toHaveCount(0);
      await invariants.assertQuiescent({ role });
      expect(sim.requestsFor("GET", "/api/carts")).toHaveLength(0);
    });
  }
});
