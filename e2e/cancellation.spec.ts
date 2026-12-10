import { expect, test } from "@playwright/test";
import type { Page, Request, Route } from "@playwright/test";

import { serve } from "./fixtures/cancellation.ts";
import { settle } from "./fixtures/navigation.ts";
import { mockOrders } from "./fixtures/orders.ts";
import { mockProducts } from "./fixtures/products.ts";
import { API_URL, enter } from "./fixtures/session.ts";

export const hold = (held: Route[], route: Route) => {
  held.push(route);
};

export const record = (requests: Request[], request: Request) => {
  requests.push(request);
};

export const identify = (request: Request) => new URL(request.url()).pathname;

export const isOrder = (request: Request) =>
  /\/api\/(carts|users)(?:\/|$)/.test(identify(request));

export const count = (held: Route[]) => held.length;

export const countFailures = (failed: Request[], held: Route[]) =>
  held.filter(hasFailed.bind(undefined, failed)).length;

export const hasFailed = (failed: Request[], route: Route) =>
  failed.includes(route.request());

export const ignore = () => undefined;

export const abortHeld = (route: Route) => route.abort().catch(ignore);

export const release = (route: Route) => route.fallback();

export const checkAborted = (route: Route) =>
  expect(route.request().failure()?.errorText).toMatch(
    /abort|cancel|interrupt/i,
  );

export const checkProducts = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  const held: Route[] = [];
  const categories: Route[] = [];
  const failed: Request[] = [];
  page.on("requestfailed", record.bind(undefined, failed));
  await page.route(`${API_URL}/products/search?*`, hold.bind(undefined, held));
  await page.route(
    `${API_URL}/products/categories`,
    hold.bind(undefined, categories),
  );
  await page.goto("/products?q=lamp");
  await expect.poll(count.bind(undefined, held)).toBe(1);
  expect(categories).toHaveLength(0);
  // A collection before departure: a signal that only the engine's internals hold must not
  // lose the abort (WebKit bug 329251).
  await page.requestGC();

  await page.getByRole("link", { exact: true, name: "Orders" }).click();
  await expect(page).toHaveURL("/orders");
  await expect(
    page.getByText("You do not have permission to read orders."),
  ).toBeVisible();

  try {
    await expect.poll(countFailures.bind(undefined, failed, held)).toBe(1);
    held.forEach(checkAborted);
  } finally {
    await Promise.all(held.map(abortHeld));
  }

  await page.getByRole("link", { exact: true, name: "Products" }).click();
  await expect.poll(count.bind(undefined, categories)).toBe(1);
  await expect(
    page.locator('[itemtype="https://schema.org/OfferCatalog"]'),
  ).toBeVisible();
  await page.requestGC();
  await page.getByRole("link", { exact: true, name: "Orders" }).click();
  await expect(page).toHaveURL("/orders");
  await expect(
    page.getByText("You do not have permission to read orders."),
  ).toBeVisible();

  try {
    await expect
      .poll(countFailures.bind(undefined, failed, categories))
      .toBe(1);
    categories.forEach(checkAborted);
  } finally {
    await Promise.all(categories.map(abortHeld));
  }
};

export const checkOrders = async ({ page }: { page: Page }) => {
  await mockOrders(page);
  await mockProducts(page);
  await page.goto("/products");
  await enter(page);

  const held: Route[] = [];
  const requested: Request[] = [];
  const failed: Request[] = [];
  page.on("request", record.bind(undefined, requested));
  page.on("requestfailed", record.bind(undefined, failed));
  await page.route(
    /\/api\/(carts|users)(?:\/|\?|$)/,
    hold.bind(undefined, held),
  );
  // The dialog also holds a cart whose customer read must never start after departure. The
  // regions and the ledger read the same carts and users, which share one request each.
  await page.goto("/orders/1");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect.poll(count.bind(undefined, held)).toBe(3);

  const before = requested.filter(isOrder);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await settle(page);
  await page.requestGC();
  await page.getByRole("link", { exact: true, name: "Products" }).click();
  await expect(page).toHaveURL("/products");
  await expect(
    page.locator('[itemtype="https://schema.org/OfferCatalog"]'),
  ).toBeVisible();

  try {
    await expect.poll(countFailures.bind(undefined, failed, held)).toBe(3);
    held.forEach(checkAborted);
  } finally {
    await Promise.all(held.map(abortHeld));
  }

  expect(requested.filter(isOrder)).toEqual(before);
};

export const checkShared = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  const held: Route[] = [];
  const failed: Request[] = [];
  page.on("requestfailed", record.bind(undefined, failed));
  await page.route("**/cancellation-shared", serve);
  await page.route(
    `${API_URL}/products/categories`,
    hold.bind(undefined, held),
  );
  await page.goto("/cancellation-shared");
  await expect.poll(count.bind(undefined, held)).toBe(1);
  await expect(page.getByLabel("Second observer")).toHaveText("pending");
  await page.getByRole("button", { name: "Leave First observer" }).click();
  await expect(
    page.getByRole("button", { name: "Leave First observer" }),
  ).toHaveCount(0);
  await Promise.all(held.map(release));
  await expect(page.getByLabel("Second observer")).toHaveText("success");
  expect(held).toHaveLength(1);
  expect(failed).toEqual([]);
  await page.getByRole("button", { name: "Leave Second observer" }).click();
};

test(
  "one observer can leave while another completes the shared read",
  checkShared,
);

test(
  "Products aborts its held search and categories after departure",
  checkProducts,
);

test(
  "Orders aborts every held read and starts no read after departure",
  checkOrders,
);
