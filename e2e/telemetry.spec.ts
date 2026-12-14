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
