import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { mockProducts } from "./fixtures/products.ts";
import { mockReport } from "./fixtures/report.ts";

export const verifyStory = async ({ page }: { page: Page }) => {
  await mockReport(page);
  await mockProducts(page);
  await page.goto("/report");
  await page.getByRole("link", { exact: true, name: "Products" }).click();
  await page.getByRole("heading", { exact: true, name: "Products" }).click();
  await page
    .getByRole("searchbox", { name: "Search products" })
    .fill("private-value");
  await page.getByRole("link", { exact: true, name: "Lamp A" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { exact: true, name: "Network lab" }).click();
  await page.getByRole("tab", { exact: true, name: "Telemetry" }).click();
  const story = page.getByRole("list", { name: "Session story beats" });
  await expect(story).toContainText("Stockroom");
  await expect(story).toContainText("Products Catalogue");
  await expect(story).toContainText("Product Card");
  await expect(story).toContainText("dead_click");
  await expect(story).toContainText("form_field");
  await expect(story).not.toContainText("private-value");
};

test("records a human-readable session story", verifyStory);

test("records an ordered report-to-product recovery story and keeps recording after clear", async ({
  page,
}) => {
  await mockReport(page);
  await mockProducts(page);
  await page.route(/\/api\/products\/1\?.*select=reviews/, (route) =>
    route.fulfill({ json: { message: "Reviews unavailable." }, status: 500 }),
  );
  await page.goto("/stock");
  await expect(
    page.getByRole("table", { name: "Stock by category" }),
  ).toBeVisible();
  await page.getByRole("link", { exact: true, name: "Report" }).click();
  await expect(
    page.getByRole("table", { name: "USD reference rates" }),
  ).toBeVisible();
  await page.getByText("Where currencies are listed", { exact: true }).click();
  await page.getByRole("link", { exact: true, name: "Products" }).click();
  await page.getByRole("link", { exact: true, name: "Lamp A" }).click();

  const product = page.getByRole("dialog", { exact: true, name: "Lamp A" });
  const reviews = product.getByRole("region", { exact: true, name: "Reviews" });

  await expect(reviews.getByRole("alert")).toContainText(
    "The reviews could not be read.",
  );
  await page.unroute(/\/api\/products\/1\?.*select=reviews/);
  await reviews.getByRole("button", { exact: true, name: "Try again" }).click();
  await expect(reviews.getByRole("listitem").first()).toBeVisible();
  await expect(reviews.getByRole("alert")).toHaveCount(0);
  await product.getByRole("button", { exact: true, name: "Close" }).click();
  await expect(product).toHaveCount(0);
  await page.getByRole("button", { exact: true, name: "Network lab" }).click();
  await page.getByRole("tab", { exact: true, name: "Telemetry" }).click();

  const story = page.getByRole("list", { name: "Session story beats" });
  const beats = story.getByRole("listitem");

  const report = beats.filter({
    hasText: "Entered /report",
  });

  const leaving = beats.filter({
    hasText: "Left /report",
  });

  const catalogue = beats
    .filter({ has: page.getByText("Entered /products", { exact: true }) })
    .last();

  const productView = beats.filter({ hasText: "Entered /products/1" });

  const retry = beats.filter({ hasText: 'Clicked "Try again"' });

  await expect(
    beats
      .filter({ hasText: 'Clicked "Where currencies are listed"' })
      .locator("div > span"),
  ).toHaveText(["Stockroom", "Exchange Rates Report"]);
  await expect(
    beats.filter({ hasText: 'Clicked "Lamp A"' }).locator("div > span"),
  ).toHaveText(["Stockroom", "Products Catalogue", "Product Card"]);

  await expect(retry.locator("div > span")).toHaveText([
    "Stockroom",
    "Products Catalogue",
    "Product Details",
  ]);

  const expected = [
    [report, "pageview"],
    [leaving, "route_leave"],
    [catalogue, "pageview"],
    [productView, "pageview"],
    [retry, "click"],
  ] as const;

  const sequences: number[] = [];

  for (const [beat, kind] of expected) {
    const heading = beat.locator("strong");

    await expect(heading).toHaveText(new RegExp(`^#\\d+ · ${kind}$`));
    sequences.push(Number((await heading.innerText()).split(" ")[0]?.slice(1)));
  }

  expect(sequences).toEqual(
    [...new Set(sequences)].sort((first, second) => first - second),
  );

  const clear = page.getByRole("button", { exact: true, name: "Clear story" });

  await clear.click();
  await expect(beats).toHaveText(["No story beats yet."]);
  await expect(clear).toBeDisabled();

  await page.getByRole("link", { exact: true, name: "Report" }).click();
  await expect(report).toBeVisible();
  await expect(retry).toHaveCount(0);
  await expect(clear).toBeEnabled();
});
