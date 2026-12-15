import { expect, test } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

import { mockOrders } from "./fixtures/orders.ts";
import { mockProducts } from "./fixtures/products.ts";
import { mockReport } from "./fixtures/report.ts";

test.use({ reducedMotion: "reduce", viewport: { height: 844, width: 390 } });

const checkWidth = async (page: Page) => {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
};

const checkBottom = async (locator: Locator) => {
  await expect
    .poll(async () => {
      const box = await locator.boundingBox();

      return box && Math.round(box.y + box.height);
    })
    .toBe(844);
};

test("bottom navigation opens the tools drawer and hands off to Network lab", async ({
  page,
}) => {
  await mockReport(page);
  await page.goto("/report");
  await expect(
    page.getByRole("table", { name: "USD reference rates" }),
  ).toBeVisible();

  const nav = page.getByRole("banner").getByRole("navigation");
  const more = nav.getByRole("button", { exact: true, name: "More" });
  const tools = page.locator("#tools");

  await expect(nav).toHaveCSS("position", "fixed");
  await checkBottom(nav);
  await checkWidth(page);
  await expect(tools).toBeHidden();
  await more.click();
  await expect(tools).toBeVisible();
  await expect(
    tools.getByRole("button", { exact: true, name: "Close tools" }),
  ).toBeVisible();
  await expect(
    tools.getByRole("button", { name: /^Preferences:/ }),
  ).toBeVisible();
  await expect(
    tools.getByRole("button", { exact: true, name: "Feature flags" }),
  ).toBeVisible();
  await checkWidth(page);

  await tools.getByRole("button", { exact: true, name: "Network lab" }).click();
  await expect(tools).toBeHidden();
  await expect(
    page.getByRole("complementary", { exact: true, name: "Network lab" }),
  ).toBeVisible();
  await checkWidth(page);
});

test("products and stock fit the viewport and product modals fill the bottom sheet", async ({
  page,
}) => {
  await mockProducts(page);
  await page.goto("/stock");
  await expect(
    page.getByRole("table", { name: "Stock by category" }),
  ).toBeVisible();
  await checkWidth(page);
  await page.getByRole("link", { exact: true, name: "Products" }).click();
  await expect(
    page.getByRole("list", { exact: true, name: "Products" }),
  ).toBeVisible();
  await checkWidth(page);

  const modal = page.locator(".react-aria-Modal[data-fill-on-mobile]");

  for (const [pathname, name] of [
    ["/products/1", "Lamp A"],
    ["/products/bulk-price", "Bulk price change"],
  ] as const) {
    await page.goto(pathname);
    await expect(
      modal.getByRole("dialog", { exact: true, name }),
    ).toBeVisible();
    await expect(modal).toHaveCSS("width", "390px");
    await checkBottom(modal);
    await checkWidth(page);
  }
});

test("order detail keeps its standard modal on mobile", async ({
  baseURL,
  context,
  page,
}) => {
  await mockOrders(page);
  await context.addCookies([
    { name: "demoAccount", url: `${baseURL}/api`, value: "emilys" },
  ]);
  await page.goto("/orders/12");

  const modal = page.locator(".react-aria-Modal");

  await expect(
    modal.getByRole("dialog", { exact: true, name: "Order 12" }),
  ).toBeVisible();
  await expect(
    page.locator(".react-aria-Modal[data-fill-on-mobile]"),
  ).toHaveCount(0);
  await checkWidth(page);
});
