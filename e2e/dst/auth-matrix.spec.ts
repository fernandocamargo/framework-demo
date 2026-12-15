// Exhaustive Sign-in & Session backend-outcome matrix under Deterministic Simulation Testing.
// Drives the unmodified production bundle over real loopback HTTP + HttpOnly cookies.

import type { Page } from "@playwright/test";

import { expect, test } from "./fixture.ts";

const account = (page: Page) => page.getByRole("region", { name: "Account" });

const openAccount = async (page: Page) => {
  const trigger = account(page).locator(":scope > button[popovertarget]");
  await trigger.waitFor({ state: "visible" });

  if (!(await account(page).locator("#account:popover-open").count()))
    await trigger.click();
};

const signInAs = async (page: Page, label: string) => {
  await openAccount(page);
  await account(page).getByRole("button", { name: label }).click();
};

test.describe("DST: Sign-in & Session backend outcome matrix", () => {
  test("200 admin login unlocks privileged controls and survives reload", async ({
    invariants,
    page,
    sim,
  }) => {
    await page.goto(`${sim.baseURL}/products`);
    await signInAs(page, "Sign in as Emily (admin)");
    await expect(account(page).getByText("Emily Johnson")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("button", { name: "Add one to stock" }).first(),
    ).toBeVisible();
    await invariants.assertQuiescent({ role: "admin" });

    await page.reload();
    await openAccount(page);
    await expect(account(page).getByText("Emily Johnson")).toBeVisible();
    await invariants.assertQuiescent({ role: "admin" });
  });

  test("200 read-only user login never exposes privileged controls", async ({
    invariants,
    page,
    sim,
  }) => {
    await page.goto(`${sim.baseURL}/products`);
    await signInAs(page, "Sign in as Avery (user)");
    await expect(account(page).getByText("Avery Perez")).toBeVisible();
    await page.keyboard.press("Escape");
    await invariants.assertQuiescent({ role: "user" });
  });

  test("400 credential refusal keeps form credentials, focus, and raises zero toasts", async ({
    invariants,
    page,
    sim,
  }) => {
    sim.on(
      { method: "POST", path: "/api/auth/login" },
      {
        body: { message: "Invalid credentials." },
        kind: "status",
        status: 400,
      },
    );

    await page.goto(`${sim.baseURL}/products`);
    await openAccount(page);
    await account(page)
      .getByRole("textbox", { exact: true, name: "Username" })
      .fill("emilys");
    await account(page).getByLabel("Password", { exact: true }).fill("wrong");

    const submit = account(page)
      .getByRole("form")
      .getByRole("button", { exact: true, name: "Sign in" });

    await submit.focus();
    await page.keyboard.press("Enter");
    await expect(account(page).getByText(/Sign-in was refused/)).toBeVisible();
    await expect(
      account(page).getByRole("textbox", { exact: true, name: "Username" }),
    ).toHaveValue("emilys");
    await expect(submit).toBeFocused();
    await expect(
      page.getByRole("region", { name: "Errors" }).getByRole("alertdialog"),
    ).toHaveCount(0);
    await invariants.assertQuiescent({ role: "guest" });
  });

  test("200 login with blocked Set-Cookie reports cookies unavailable and stays guest", async ({
    invariants,
    page,
    sim,
  }) => {
    sim.on(
      { method: "POST", path: "/api/auth/login" },
      { kind: "dropCookies" },
    );

    await page.goto(`${sim.baseURL}/products`);
    await signInAs(page, "Sign in as Emily (admin)");
    await expect(
      account(page).getByText(/Sign-in cookies are unavailable/),
    ).toBeVisible();
    await expect(account(page).getByText("Emily Johnson")).toHaveCount(0);
    await invariants.assertQuiescent({ role: "guest" });
  });

  test("401 on restored session triggers one refresh and replays /auth/me cleanly", async ({
    context,
    invariants,
    page,
    sim,
  }) => {
    await context.addCookies([
      { name: "demoAccount", url: `${sim.baseURL}/api`, value: "emilys" },
    ]);
    sim.sequence({ method: "GET", path: "/api/auth/me" }, [
      { body: { message: "Expired." }, kind: "status", status: 401 },
      { kind: "pass" },
    ]);

    await page.goto(`${sim.baseURL}/products`);
    await openAccount(page);
    await expect(account(page).getByText("Emily Johnson")).toBeVisible();
    expect(sim.requestsFor("POST", "/api/auth/refresh")).toHaveLength(1);
    expect(sim.requestsFor("GET", "/api/auth/me")).toHaveLength(2);
    await invariants.assertQuiescent({ role: "admin" });
  });

  test("401 on /auth/me followed by 401 refresh converges safely to guest", async ({
    context,
    invariants,
    page,
    sim,
  }) => {
    await context.addCookies([
      { name: "demoAccount", url: `${sim.baseURL}/api`, value: "emilys" },
    ]);
    sim.on(
      { method: "GET", path: "/api/auth/me" },
      { body: { message: "Expired." }, kind: "status", status: 401 },
    );
    sim.on(
      { method: "POST", path: "/api/auth/refresh" },
      { body: { message: "Expired." }, kind: "status", status: 401 },
    );

    await page.goto(`${sim.baseURL}/products`);
    await openAccount(page);
    await expect(
      account(page).getByRole("button", { name: "Sign in as Emily (admin)" }),
    ).toBeVisible();
    await expect(account(page).getByText("Emily Johnson")).toHaveCount(0);
    await invariants.assertQuiescent({ role: "guest" });
  });

  test("200 malformed /auth/me payload is caught cleanly without crashing the shell", async ({
    context,
    invariants,
    page,
    sim,
  }) => {
    await context.addCookies([
      { name: "demoAccount", url: `${sim.baseURL}/api`, value: "emilys" },
    ]);
    sim.on(
      { method: "GET", path: "/api/auth/me" },
      { kind: "malformed", raw: '{"broken":123}', status: 200 },
    );

    await page.goto(`${sim.baseURL}/products`);
    await expect(
      page.getByRole("button", { name: "Account unavailable" }),
    ).toBeVisible();
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await invariants.assertQuiescent({ role: "guest" });
  });

  test("500 and network abort on login fail cleanly without leaking raw transport errors", async ({
    invariants,
    page,
    sim,
  }) => {
    sim.on(
      { method: "POST", path: "/api/auth/login" },
      {
        body: { message: "Simulated server failure." },
        kind: "status",
        status: 500,
      },
    );

    await page.goto(`${sim.baseURL}/products`);
    await signInAs(page, "Sign in as Emily (admin)");
    await expect(account(page).getByRole("alert")).toBeVisible();
    await invariants.assertQuiescent({ role: "guest" });

    sim.clearRules();
    sim.on({ method: "POST", path: "/api/auth/login" }, { kind: "abort" });
    await account(page)
      .getByRole("button", { name: "Sign in as Emily (admin)" })
      .click();
    await expect(account(page).getByRole("alert")).toBeVisible();
    await invariants.assertQuiescent({ role: "guest" });
  });

  test("slow login barrier suppresses duplicate submits and preserves keyboard focus", async ({
    invariants,
    page,
    sim,
  }) => {
    const loginBarrier = sim.hold({ method: "POST", path: "/api/auth/login" });

    await page.goto(`${sim.baseURL}/products`);
    await openAccount(page);

    const adminButton = account(page).getByRole("button", {
      name: "Sign in as Emily (admin)",
    });

    await adminButton.focus();
    await page.keyboard.press("Enter");
    await loginBarrier.arrived;

    await expect(adminButton).toHaveAttribute("data-pending", "true");
    await expect(adminButton).toBeFocused();

    // Press Enter again while the first login is still held at the barrier.
    await page.keyboard.press("Enter");
    expect(loginBarrier.count()).toBe(1);

    loginBarrier.release();
    await expect(account(page).getByText("Emily Johnson")).toBeVisible();
    expect(sim.requestsFor("POST", "/api/auth/login")).toHaveLength(1);
    await invariants.assertQuiescent({ role: "admin" });
  });
});
