import type { Page, Route } from "@playwright/test";

import {
  catalogue,
  picture,
  reviews,
} from "../../src/clients/dummyjson/fixtures.ts";
import {
  compare,
  identify,
  matches,
} from "../../src/clients/dummyjson/helpers/mocks.ts";
import { isStock } from "../../src/clients/dummyjson/mocks.ts";
import type { Product } from "../../src/services/products/types.ts";
import { API_URL as BASE_URL } from "./session.ts";
import { mockStock } from "./stock.ts";

export const serveProducts = (products: Product[], route: Route) => {
  const { pathname, searchParams } = new URL(route.request().url());

  const category = pathname.startsWith("/api/products/category/")
    ? decodeURIComponent(pathname.slice("/api/products/category/".length))
    : "";

  const found = products
    .filter(matches.bind(undefined, category, searchParams.get("q") ?? ""))
    .sort(
      compare.bind(
        undefined,
        searchParams.get("sortBy") ?? "title",
        searchParams.get("order") ?? "asc",
      ),
    );

  const skip = Number(searchParams.get("skip") ?? 0);
  const limit = Number(searchParams.get("limit") ?? 30);

  return route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: {
      products: found.slice(skip, limit === 0 ? undefined : skip + limit),
      total: found.length,
    },
  });
};

export const servePicture = (route: Route) =>
  route.fulfill({
    body: picture,
    contentType: "image/svg+xml",
  });

export const copy = (product: Product) => ({ ...product });

export const mockProducts = async (
  page: Page,
  writing = Promise.resolve(),
  refuses = false,
) => {
  const products = catalogue.map(copy);
  await mockStock(page);
  await page.route(
    `${BASE_URL}/products?*`,
    serveProducts.bind(undefined, products),
  );
  await page.route(
    `${BASE_URL}/products/search?*`,
    serveProducts.bind(undefined, products),
  );
  await page.route(
    `${BASE_URL}/products/category/**`,
    serveProducts.bind(undefined, products),
  );
  await page.route("https://placehold.co/**", servePicture);
  await page.route(
    /\/api\/products\/\d+(?:\?|$)/,
    respondProduct.bind(undefined, products, writing, refuses),
  );
};

export const respondProduct = async (
  products: Product[],
  writing: Promise<void>,
  refuses: boolean,
  route: Route,
) => {
  const { pathname, searchParams } = new URL(route.request().url());

  const product = products.find(
    identify.bind(undefined, pathname.split("/").at(-1) ?? ""),
  );

  if (route.request().method() === "OPTIONS")
    return route.fulfill({
      headers: {
        "access-control-allow-headers": "content-type",
        "access-control-allow-methods": "GET, PATCH, OPTIONS",
        "access-control-allow-origin": "*",
      },
    });

  if (product && route.request().method() === "PATCH") {
    const body: unknown = route.request().postDataJSON();
    await writing;

    if (refuses || !isStock(body))
      return route.fulfill({
        headers: { "access-control-allow-origin": "*" },
        json: { message: "Stock change refused." },
        status: 400,
      });

    Object.assign(product, { stock: body.stock });
  }

  return route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    ...(product
      ? {
          json:
            searchParams.get("select") === "reviews"
              ? { reviews: product.id === 1 ? reviews : [] }
              : { ...product, images: [product.thumbnail] },
        }
      : { json: { message: "Product not found." }, status: 404 }),
  });
};

export const serveProduct = (route: Route) =>
  respondProduct(catalogue, Promise.resolve(), false, route);
