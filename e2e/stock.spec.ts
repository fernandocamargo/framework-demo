import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { mockStock, saveSettings } from "./fixtures/stock.ts";

export const prepare = ({ page }: { page: Page }) => mockStock(page);

export const checkStock = async ({ page }: { page: Page }) => {
  await page.goto("/stock");
  await expect(
    page.getByRole("heading", { name: "1 product is out of stock" }),
  ).toBeVisible();
  const table = page.getByRole("table", { name: "Stock by category" });

  await expect(table.getByRole("row")).toHaveCount(4);
  await expect(table.getByRole("row", { name: /Lighting/ })).toContainText(
    "104",
  );
  await expect(table.getByRole("row", { name: /Lighting/ })).toContainText(
    "$4,200.00",
  );
  await expect(table.getByRole("row", { name: /Desks/ })).toContainText(
    "$400.00",
  );
  await expect(table.getByRole("link")).toHaveCount(3);

  const shortest = page.getByRole("list", {
    name: "The products closest to running out",
  });

  await expect(shortest.getByRole("listitem")).toHaveCount(5);
  await expect(shortest.getByRole("listitem").first()).toContainText("Lamp A");
  await expect(shortest.getByRole("listitem").first()).toContainText(
    "Out of stock",
  );
  await expect(shortest.getByRole("link")).toHaveCount(0);
  await expect(
    page.getByRole("link", { exact: true, name: "Stock" }),
  ).toHaveAttribute("href", "/stock");
};

export const checkSettings = async ({ page }: { page: Page }) => {
  await page.addInitScript(saveSettings);
  await page.goto("/stock?locale=en-US&skin=default");
  await expect(
    page.getByRole("heading", { name: "1 produto está esgotado" }),
  ).toBeVisible();
  await expect(
    page.getByRole("table", { name: "Estoque por categoria" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { exact: true, name: "Estoque" }),
  ).toHaveAttribute("href", "/stock");
  await expect(page.getByRole("article")).toHaveCSS("color-scheme", "dark");
};

test.beforeEach(prepare);

test(
  "the stock report shows the headline, category totals and least stocked products",
  checkStock,
);

test("the stock report uses the session language and dark skin", checkSettings);
