import { expect, test } from "@playwright/test";
import type { BrowserContext, Page, Response } from "@playwright/test";

import { catalogue } from "../src/clients/dummyjson/fixtures.ts";
import type { Product } from "../src/services/products/types.ts";
import {
  copy,
  respondProduct,
  servePicture,
  serveProducts,
} from "./fixtures/products.ts";
import { API_URL, enter, mockSession, open } from "./fixtures/session.ts";
import { serveCategories } from "./fixtures/stock.ts";

export const rows = (page: Page) =>
  page.getByRole("list", { name: "Products" }).getByRole("listitem");

export const isStockWrite = (response: Response) =>
  response.request().method() === "PATCH" &&
  /\/api\/products\/\d+$/.test(new URL(response.url()).pathname);

export const dispatchVisibilityChange = () =>
  document.dispatchEvent(new Event("visibilitychange", { bubbles: true }));

export const mockSharedCatalogue = async (page: Page, products: Product[]) => {
  await mockSession(page);
  await page.route(`${API_URL}/products/categories`, serveCategories);
  await page.route(
    `${API_URL}/products?*`,
    serveProducts.bind(undefined, products),
  );
  await page.route(
    `${API_URL}/products/search?*`,
    serveProducts.bind(undefined, products),
  );
  await page.route(
    `${API_URL}/products/category/**`,
    serveProducts.bind(undefined, products),
  );
  await page.route("https://placehold.co/**", servePicture);
  await page.route(
    /\/api\/products\/\d+(?:\?|$)/,
    respondProduct.bind(undefined, products, Promise.resolve(), false),
  );
};

export const checkSharedStock = async ({
  context,
}: {
  context: BrowserContext;
}) => {
  const products = catalogue.map(copy);
  const firstPage = await context.newPage();
  await mockSharedCatalogue(firstPage, products);
  await firstPage.goto("/products");
  await enter(firstPage);

  const secondPage = await context.newPage();
  await mockSharedCatalogue(secondPage, products);
  await secondPage.goto("/products");
  await open(secondPage);
  await expect(
    secondPage
      .getByRole("region", { name: "Account" })
      .getByRole("button", { name: "Sign out" }),
  ).toBeVisible();

  const firstPageRow = rows(firstPage).first();
  const secondPageRow = rows(secondPage).first();
  const firstPageCount = firstPageRow.locator('[itemprop="inventoryLevel"]');
  const secondPageCount = secondPageRow.locator('[itemprop="inventoryLevel"]');

  const addOne = firstPageRow.getByRole("button", {
    name: "Add one to stock",
  });

  await expect(firstPageRow.getByRole("heading")).toHaveText("Cable");
  await expect(firstPageCount).toHaveAttribute("value", "5");
  await expect(secondPageCount).toHaveAttribute("value", "5");

  await firstPage.bringToFront();
  const written = firstPage.waitForResponse(isStockWrite);
  await addOne.click();
  await written;
  await expect(firstPageCount).toHaveAttribute("value", "6");
  await expect(secondPageCount).toHaveAttribute("value", "5");

  await secondPage.bringToFront();
  await secondPage.evaluate(dispatchVisibilityChange);
  await expect(secondPageCount).toHaveAttribute("value", "6");
};

test(
  "a stock change in one tab reaches the other tab when it gains focus",
  checkSharedStock,
);
