import { expect, test } from "@playwright/test";
import type { Page, Route, WebSocketRoute } from "@playwright/test";

import {
  BASE_URL,
  EVENTS_PATH,
  SOCKET_URL,
} from "../src/clients/emsc/constants.ts";
import { catalogue, describe } from "../src/clients/emsc/fixtures.ts";
import { mockFaults } from "./fixtures/lab.ts";
import { check } from "./fixtures/microdata.ts";
import { mockOrders } from "./fixtures/orders.ts";
import { mockEditor } from "./fixtures/product-editor.ts";
import { mockProducts, servePicture } from "./fixtures/products.ts";
import { mockReport } from "./fixtures/report.ts";
import { enter } from "./fixtures/session.ts";
import { mockStock } from "./fixtures/stock.ts";
import { mockTrams } from "./fixtures/trams.ts";

export const verifyProducts = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  await page.goto("/products");
  await expect(
    page.getByRole("list", { name: "Products" }).getByRole("listitem"),
  ).toHaveCount(12);
  await check(page);
  await enter(page);
  await check(page);

  await page.getByRole("link", { exact: true, name: "Lamp A" }).click();
  const product = page.getByRole("dialog", { exact: true, name: "Lamp A" });
  await expect(
    product.getByRole("region", { name: "Reviews" }).getByRole("listitem"),
  ).toHaveCount(1);
  await check(page);

  await page.goto("/products/4");
  await expect(
    page
      .getByRole("dialog", { exact: true, name: "Desk" })
      .getByRole("heading", {
        name: "No reviews yet",
      }),
  ).toBeVisible();
  await check(page);

  await page.goto("/products/999?q=lamp");
  await expect(
    page.getByRole("alertdialog", { name: "The product could not be read" }),
  ).toBeVisible();
  await check(page);
};

export const verifyEditors = async ({ page }: { page: Page }) => {
  await mockEditor(page);
  await page.goto("/products");
  await enter(page);
  await page.goto("/products/1/edit");
  const editor = page.getByRole("dialog", { name: "Edit product" });
  await expect(editor.getByRole("combobox", { name: "Category" })).toHaveValue(
    "lighting",
  );
  await expect(
    editor.getByRole("button", { name: "Save product" }),
  ).toBeEnabled();
  await check(page);

  await editor
    .getByRole("textbox", { exact: true, name: "Title" })
    .fill("Unsaved lamp");
  await editor.getByRole("button", { exact: true, name: "Close" }).click();

  const discard = page.getByRole("alertdialog", {
    name: "Discard unsaved changes?",
  });

  await expect(discard).toBeVisible();
  await check(page);
  await discard.getByRole("button", { name: "Discard changes" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  await page.goto("/products/new");
  const creation = page.getByRole("dialog", { name: "New product" });
  await expect(
    creation.getByRole("combobox", { name: "Category" }),
  ).toContainText("Lighting");
  await expect(
    creation.getByRole("button", { name: "Save product" }),
  ).toBeEnabled();
  await check(page);

  await page.goto("/products/1/delete");
  const deletion = page.getByRole("dialog", { name: "Delete Lamp A?" });
  await expect(
    deletion.getByRole("button", { exact: true, name: "Delete" }),
  ).toBeEnabled();
  await check(page);
};

export const verifyOrders = async ({ page }: { page: Page }) => {
  await mockOrders(page);
  await page.goto("/orders");
  await enter(page);
  await expect(
    page.getByRole("list", { name: "Orders by state" }).getByRole("listitem"),
  ).toHaveCount(51);
  await expect(
    page.getByRole("region", { name: "Order ledger" }).getByRole("listitem"),
  ).toHaveCount(12);
  await check(page);

  await page.getByRole("link", { name: "Texas, 3 orders" }).click();
  await expect(
    page.getByRole("region", { name: "Order ledger" }).getByRole("listitem"),
  ).toHaveCount(3);
  await check(page);
  await page.getByRole("link", { exact: true, name: "Order 12" }).click();
  const order = page.getByRole("dialog", { exact: true, name: "Order 12" });
  await expect(
    order.getByRole("list", { name: "Items" }).getByRole("listitem"),
  ).toHaveCount(1);
  await expect(order.locator('[itemprop="streetAddress"]')).toBeVisible();
  await check(page);
};

export const verifyReports = async ({ page }: { page: Page }) => {
  await mockReport(page);
  await mockStock(page);
  await page.goto("/");
  await expect(page).toHaveURL(/\/report$/);
  await expect(
    page.getByRole("table", { name: "USD reference rates" }).getByRole("row"),
  ).toHaveCount(8);
  await check(page);

  await page.goto("/stock");
  await expect(
    page.getByRole("table", { name: "Stock by category" }).getByRole("row"),
  ).toHaveCount(4);
  await expect(
    page
      .getByRole("list", { name: "The products closest to running out" })
      .getByRole("listitem"),
  ).toHaveCount(5);
  await check(page);
};

export const matchesCatalogue = (url: URL) =>
  url.origin === BASE_URL && url.pathname === EVENTS_PATH;

export const serveCatalogue = (route: Route) => {
  const identifier = new URL(route.request().url()).searchParams.get("eventid");

  return route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: identifier ? describe(identifier) : catalogue,
  });
};

export const ignore = (_socket: WebSocketRoute) => {};

export const verifyMaps = async ({ page }: { page: Page }) => {
  await mockTrams(page);
  await page.routeWebSocket(SOCKET_URL, ignore);
  await page.route(matchesCatalogue, serveCatalogue);
  await page.route("https://api.mapbox.com/**", servePicture);
  await page.goto("/observatory");
  await expect(page.getByRole("rowheader", { name: "PAC" })).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Helsinki trams" }),
  ).toContainText("1 tram in view");
  await check(page);
};

export const verifyPanels = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  await mockFaults(page);
  await page.goto("/products");
  await expect(
    page.getByRole("list", { name: "Products" }).getByRole("listitem"),
  ).toHaveCount(12);

  for (const name of [
    "Keyboard shortcuts",
    "Command palette",
    "Feature flags",
  ]) {
    await page.getByRole("button", { exact: true, name }).click();
    const dialog = page.getByRole("dialog", { exact: true, name });
    await expect(dialog).toBeVisible();
    await check(page);
    await dialog.getByRole("button", { exact: true, name: "Close" }).click();
    await expect(dialog).toHaveCount(0);
  }

  await page.getByRole("button", { exact: true, name: "Network lab" }).click();
  const lab = page.getByRole("complementary", { name: "Network lab" });
  await expect(
    lab
      .getByRole("list", { name: "The API client's latest requests" })
      .getByRole("listitem")
      .first(),
  ).toBeVisible();
  await check(page);
  await lab.getByRole("tab", { exact: true, name: "Flags" }).click();
  await expect(
    lab.getByRole("region", { name: "Feature flags" }),
  ).toBeVisible();
  await check(page);
  await lab.getByRole("button", { name: "Close the network lab" }).click();
  await expect(lab).toHaveCount(0);

  await page.getByRole("button", { name: "Take the tour" }).click();
  const tour = page.getByRole("complementary", { name: "Guided tour" });
  await expect(
    tour.getByRole("heading", { name: "The address holds the filters" }),
  ).toBeVisible();
  await expect(
    page.getByRole("list", { name: "Products" }).getByRole("listitem"),
  ).toHaveCount(12);
  await check(page);
};

test("the catalogue and product dialogs use valid microdata", verifyProducts);

test(
  "the editors, discard alert and delete dialog use valid microdata",
  verifyEditors,
);

test("the orders page and order dialog use valid microdata", verifyOrders);

test("the default report and stock report use valid microdata", verifyReports);

test("the Maps route uses valid microdata", verifyMaps);

test(
  "the application dialogs, lab tabs and tour use valid microdata",
  verifyPanels,
);
