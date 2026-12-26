// Seeded Browser VOPR / Chaos Explorer.
// Drives randomized legal user journeys across routes, filters, dialogs, and sessions
// while the loopback simulator injects deterministic backend faults from the same SEED.
// Replay any failure with: `SEED=<n> npx playwright test --config playwright.dst.config.ts e2e/dst/explorer.spec.ts`

import type { Page, Request } from "@playwright/test";

import { expect, test } from "./fixture.ts";
import { Prng, readSeed } from "./prng.ts";

const SEEDS_COUNT = Number(process.env.DST_SEEDS ?? 3);
const STEPS_PER_SEED = Number(process.env.DST_STEPS ?? 10);

const BASE_SEED = readSeed();

const SEEDS = process.env.SEED
  ? [BASE_SEED]
  : Array.from(
      { length: SEEDS_COUNT },
      (_, index) => (BASE_SEED + index * 7919) >>> 0,
    );

const QUERIES = ["lamp", "desk", "cable", ""];

const ROUTES = ["/products", "/stock"];

const dismissAnyDialog = async (page: Page) => {
  const dialog = page.getByRole("dialog");

  if (!(await dialog.count())) return;

  const close = dialog.getByRole("button", { name: "Close" });

  if (await close.isVisible()) await close.click();
  else await page.keyboard.press("Escape");

  await expect(dialog).toHaveCount(0);
};

// A canceled load of these kinds reaches the page as an error. Pictures stay out of the wait.
const LOADS = new Set(["fetch", "script", "xhr"]);

const watchLoads = (page: Page) => {
  const loading = new Set<Request>();

  page.on("request", (request) => {
    if (LOADS.has(request.resourceType())) loading.add(request);
  });
  page.on("requestfinished", (request) => loading.delete(request));
  page.on("requestfailed", (request) => loading.delete(request));

  return loading;
};

// A `page.goto` during a load makes WebKit cancel that load, and the page that is going away still
// reports the cancel as an error. `idle()` does not wait for a lazy chunk, so also count loads.
const leaveFor = async (page: Page, loading: Set<Request>, url: string) => {
  await expect
    .poll(async () => {
      await page.evaluate("window.__framework?.idle?.()");

      return loading.size;
    })
    .toBe(0);
  await page.goto(url);
};

for (const runSeed of SEEDS)
  test(`seeded chaos journey preserves global invariants (SEED=${runSeed})`, async ({
    invariants,
    page,
    sim,
  }) => {
    const prng = new Prng(runSeed);
    const loading = watchLoads(page);

    await page.goto(`${sim.baseURL}/products`);
    await expect(page.getByRole("main")).toBeVisible();

    // Inject deterministic transient faults (~20% of API requests) during the journey.
    sim.enableChaos({
      abortRate: 0.05,
      malformedRate: 0.05,
      prng,
      rateLimitRate: 0.05,
      serverErrorRate: 0.05,
    });

    for (let step = 0; step < STEPS_PER_SEED; step++) {
      // Clear any modal that finished mounting asynchronously after the previous step.
      await dismissAnyDialog(page);

      const action = prng.pick([
        "navigate",
        "search",
        "open-or-close-dialog",
        "toggle-account-popover",
        "recover-if-alert",
      ] as const);

      if (action === "navigate") {
        const target = prng.pick(ROUTES);
        await leaveFor(page, loading, `${sim.baseURL}${target}`);
      } else if (action === "search") {
        const searchbox = page.getByRole("searchbox", {
          name: "Search products",
        });

        if (await searchbox.isVisible()) {
          await searchbox.fill(prng.pick(QUERIES));
          await searchbox.press("Enter");
        }
      } else if (action === "open-or-close-dialog") {
        const firstProduct = page
          .getByRole("list", { exact: true, name: "Products" })
          .getByRole("link")
          .first();

        if (await firstProduct.isVisible()) {
          const clicked = await firstProduct
            .click({ timeout: 3000 })
            .then(() => true)
            .catch(() => false);

          if (clicked) await expect(page.getByRole("dialog")).toBeVisible();
        }
      } else if (action === "toggle-account-popover") {
        const account = page.getByRole("region", { name: "Account" });
        const trigger = account.locator(":scope > button[popovertarget]");

        if (await trigger.isVisible()) {
          await trigger.click();
          await page.keyboard.press("Escape");
        }
      } else if (action === "recover-if-alert") {
        const retry = page
          .getByRole("main")
          .getByRole("button", { name: "Try again" });

        if (await retry.isVisible()) {
          sim.disableChaos();
          await retry.click();
          sim.enableChaos({
            abortRate: 0.05,
            malformedRate: 0.05,
            prng,
            rateLimitRate: 0.05,
            serverErrorRate: 0.05,
          });
        }
      }

      // Let any navigation started by this step finish, then dismiss any modal before checking quiescence.
      await page.evaluate("window.__framework?.idle?.()");
      await dismissAnyDialog(page);
      await invariants.assertQuiescent({ role: "guest" });
    }

    // Final recovery pass: disable chaos, navigate to /products, and confirm clean recovery.
    sim.disableChaos();
    await leaveFor(page, loading, `${sim.baseURL}/products`);
    await expect(
      page.getByRole("list", { exact: true, name: "Products" }),
    ).toBeVisible();
    await invariants.assertQuiescent({ role: "guest" });
  });
