import type { Page, Route } from "@playwright/test";

import { catalogue } from "../../src/clients/dummyjson/fixtures.ts";
import { identify } from "../../src/clients/dummyjson/helpers/mocks.ts";
import { isRecord } from "../../src/helpers/message/index.ts";
import type { Product } from "../../src/services/products/types.ts";
import {
  copy,
  mockProducts,
  respondProduct,
  serveProducts,
} from "./products.ts";
import { API_URL } from "./session.ts";

export const write = async (
  products: Product[],
  writing: Promise<void>,
  refuses: boolean,
  route: Route,
) => {
  if (route.request().method() !== "PATCH")
    return respondProduct(products, writing, false, route);

  const product = products.find(
    identify.bind(
      undefined,
      new URL(route.request().url()).pathname.split("/").at(-1) ?? "",
    ),
  );

  const changes: unknown = route.request().postDataJSON();
  await writing;

  if (refuses || !product || !isRecord(changes))
    return route.fulfill({ json: { message: "Save refused." }, status: 400 });
  Object.assign(product, changes);

  return route.fulfill({ json: product });
};

export const create = async (
  products: Product[],
  writing: Promise<void>,
  route: Route,
) => {
  const changes: unknown = route.request().postDataJSON();
  const first = products[0];
  await writing;

  if (!first || !isRecord(changes))
    return route.fulfill({
      json: { message: "Invalid product." },
      status: 400,
    });
  const product = { ...first, ...changes, id: 999, rating: 0, thumbnail: "" };
  products.push(product);

  return route.fulfill({ json: product });
};

export const mockEditor = async (
  page: Page,
  writing = Promise.resolve(),
  refuses = false,
) => {
  await mockProducts(page, writing);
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
    write.bind(undefined, products, writing, refuses),
  );
  await page.route(
    `${API_URL}/products/add`,
    create.bind(undefined, products, writing),
  );
};
