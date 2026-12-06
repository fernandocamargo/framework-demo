import type { Page, Route } from "@playwright/test";

import { catalogue } from "../../src/clients/dummyjson/fixtures.ts";
import { identify } from "../../src/clients/dummyjson/helpers/mocks.ts";
import type { Product } from "../../src/services/products/types.ts";
import { mockEditor } from "./product-editor.ts";
import { copy, serveProducts } from "./products.ts";
import { API_URL } from "./session.ts";

export const remove = async (
  products: Product[],
  writing: Promise<void>,
  refuses: boolean,
  route: Route,
) => {
  if (route.request().method() !== "DELETE") return route.fallback();

  const product = products.find(
    identify.bind(
      undefined,
      new URL(route.request().url()).pathname.split("/").at(-1) ?? "",
    ),
  );

  await writing;

  if (refuses || !product)
    return route.fulfill({ json: { message: "Delete refused." }, status: 400 });
  products.splice(products.indexOf(product), 1);

  return route.fulfill({
    json: {
      ...product,
      deletedOn: "2026-12-04T10:00:00.000Z",
      isDeleted: true,
    },
  });
};

export const mockDeletion = async (
  page: Page,
  writing = Promise.resolve(),
  refuses = false,
) => {
  await mockEditor(page);
  const products = catalogue.map(copy);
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
  await page.route(
    /\/api\/products\/\d+(?:\?|$)/,
    remove.bind(undefined, products, writing, refuses),
  );
};
