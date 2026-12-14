import { expect, test } from "@playwright/test";
import type { Page, Route } from "@playwright/test";

import { disable, serve } from "./fixtures/map.ts";
import { mockOrders } from "./fixtures/orders.ts";
import { mockProducts } from "./fixtures/products.ts";
import { API_URL, enter } from "./fixtures/session.ts";
import { choose } from "./fixtures/settings.ts";

export const prepare = async ({ page }: { page: Page }) => {
  await mockOrders(page);
  await page.goto("/orders");
  await enter(page);
};

export const checkMap = async ({ page }: { page: Page }) => {
  await page.goto("/orders?campaign=spring&tag=one&tag=two");
  await expect(
    page.getByRole("heading", { exact: true, name: "Orders" }),
  ).toBeVisible();
  const map = page.getByRole("list", { name: "Orders by state" });
  const ledger = page.getByRole("region", { name: "Order ledger" });
  const texas = map.getByRole("link", { name: "Texas, 3 orders" });

  await expect(map.getByRole("listitem")).toHaveCount(51);
  await expect(map.getByRole("meter")).toHaveCount(51);
  await expect(ledger.getByRole("status")).toHaveText("40 orders");
  await expect(ledger.getByRole("listitem")).toHaveCount(12);
  await expect(texas).toHaveAttribute(
    "href",
    "/orders?campaign=spring&tag=one&tag=two&region=TX",
  );
  await texas.click();
  await expect(texas).toHaveAttribute("aria-current", "true");
  await expect(page).toHaveURL(/region=TX/);
  await expect(ledger.getByRole("status")).toHaveText("3 orders to Texas");
  await expect(ledger.locator('[itemprop="orderNumber"]')).toHaveText([
    "Order 12",
    "Order 24",
    "Order 36",
  ]);
  await expect(ledger.locator('[itemprop="name"]')).toHaveText([
    "Alex R.",
    "Alex R.",
    "Alex R.",
  ]);
  await expect(ledger.getByRole("link")).toHaveCount(3);
  await expect(
    map.getByRole("link", { name: "Washington, 37 orders" }),
  ).toBeVisible();

  await texas.click();
  await expect(page).toHaveURL("/orders?campaign=spring&tag=one&tag=two");
  await expect(texas).not.toHaveAttribute("aria-current");
  await expect(ledger.getByRole("status")).toHaveText("40 orders");
  await expect(ledger.getByRole("listitem")).toHaveCount(12);
};

export const checkPaging = async ({ page }: { page: Page }) => {
  await page.goto("/orders?region=WA&campaign=spring");
  const ledger = page.getByRole("region", { name: "Order ledger" });
  const navigation = ledger.getByRole("navigation", { name: "Pages" });
  const previous = navigation.getByRole("link", { name: "Previous" });
  const next = navigation.getByRole("link", { name: "Next" });

  await expect(navigation).toContainText("Page 1 of 4");
  await expect(previous).toHaveAttribute("aria-disabled", "true");
  await expect(previous).toHaveAttribute(
    "href",
    "/orders?region=WA&campaign=spring",
  );
  await next.click();
  await expect(page).toHaveURL("/orders?region=WA&campaign=spring&page=2");
  await expect(navigation).toContainText("Page 2 of 4");
  await previous.focus();
  await previous.press("Enter");
  await expect(navigation).toContainText("Page 1 of 4");
  await expect(previous).toBeFocused();
  await expect(previous).toHaveAttribute("data-disabled", "true");
  await previous.press("Enter");
  await expect(page).toHaveURL("/orders?region=WA&campaign=spring");

  for (const number of [2, 3, 4]) {
    await next.focus();
    await next.press("Enter");
    await expect(navigation).toContainText(`Page ${number} of 4`);
  }

  await expect(ledger.getByRole("listitem")).toHaveCount(1);
  await expect(next).toBeFocused();
  await expect(next).toHaveAttribute("aria-disabled", "true");
  await expect(next).toHaveAttribute(
    "href",
    "/orders?region=WA&campaign=spring&page=4",
  );
  await next.press("Enter");
  await expect(page).toHaveURL("/orders?region=WA&campaign=spring&page=4");
};

export const checkSearch = async ({ page }: { page: Page }) => {
  await page.goto("/orders?page=2&campaign=spring");
  const texas = page.getByRole("link", { name: "Texas, 3 orders" });
  const ledger = page.getByRole("region", { name: "Order ledger" });

  await expect(ledger.locator('[itemprop="orderNumber"]').first()).toHaveText(
    "Order 13",
  );
  await texas.click();
  await expect(page).toHaveURL("/orders?page=2&campaign=spring&region=TX");
  await expect(ledger.getByRole("listitem")).toHaveCount(3);
  await texas.click();
  await expect(page).toHaveURL("/orders?page=2&campaign=spring");
  await expect(ledger.locator('[itemprop="orderNumber"]').first()).toHaveText(
    "Order 13",
  );
  await page.goto("/orders?region=AK");
  await expect(ledger).toContainText("No order ships to Alaska.");
  await expect(ledger.getByRole("list")).toHaveCount(0);
};

export const checkSettings = async ({ page }: { page: Page }) => {
  await page.goto("/orders?region=TX");
  await choose(page, "pt-BR", "default", "dark");
  await expect(
    page.getByRole("heading", { exact: true, name: "Pedidos" }),
  ).toBeVisible();
  const ledger = page.getByRole("region", { name: "Livro de pedidos" });

  await expect(ledger.getByRole("status")).toHaveText("3 pedidos para Texas");
  await expect(
    page
      .getByRole("list", { name: "Pedidos por estado" })
      .getByRole("meter", { includeHidden: true }),
  ).toHaveCount(51);
  await expect(
    page.getByRole("list", { name: "Pedidos por estado" }).getByRole("meter"),
  ).toHaveCount(50);
  await expect(
    page
      .getByRole("list", { name: "Pedidos por estado" })
      .locator('a[aria-current="true"] meter'),
  ).toBeHidden();
  await expect(ledger.locator('[itemprop="orderNumber"]').first()).toHaveText(
    "Pedido 12",
  );
  await expect(
    page.locator('[itemtype="https://schema.org/CollectionPage"]'),
  ).toHaveCSS("color-scheme", "dark");
  await choose(page, "en-US", "default");
  await expect(
    page.getByRole("region", { name: "Order ledger" }).getByRole("status"),
  ).toHaveText("3 orders to Texas");
};

test.beforeEach(prepare);

test(
  "an admin can use the 51 tiles to filter orders and return to all regions",
  checkMap,
);

test(
  "ledger paging preserves region, search parameters and focus at both ends",
  checkPaging,
);

test(
  "region links preserve the page and empty regions have no list",
  checkSearch,
);

test("orders support Portuguese messages and both skins", checkSettings);

export const enable = async (page: Page) => {
  await page
    .getByRole("button", { exact: true, name: "Feature flags" })
    .click();
  const panel = page.getByRole("dialog", { name: "Feature flags" });

  await panel.getByRole("combobox", { name: "Live map" }).selectOption("on");
  await panel.getByRole("button", { exact: true, name: "Close" }).click();
};

export const checkLiveMap = async ({ page }: { page: Page }) => {
  await page.route("https://tiles.openfreemap.org/styles/positron", serve);
  const map = page.getByRole("region", { name: "Live orders map" });
  const tiles = page.getByRole("list", { name: "Orders by state" });

  await expect(map).toHaveCount(0);
  await enable(page);
  await expect(map).toHaveAttribute("data-ready", "true");
  await expect(map.locator("canvas")).toBeVisible();
  await expect(tiles.getByRole("listitem")).toHaveCount(51);
  await map.locator('a[aria-label="Texas, 3 orders"]').click();
  await expect(page).toHaveURL(/region=TX/);
  await expect(map.locator('a[aria-label="Texas, 3 orders"]')).toHaveAttribute(
    "aria-current",
    "true",
  );
  await expect(
    page.getByRole("region", { name: "Order ledger" }).getByRole("status"),
  ).toHaveText("3 orders to Texas");
  await page
    .getByRole("button", { exact: true, name: "Feature flags" })
    .click();
  const panel = page.getByRole("dialog", { name: "Feature flags" });

  await panel.getByRole("combobox", { name: "Live map" }).selectOption("off");
  await panel.getByRole("button", { exact: true, name: "Close" }).click();
  await expect(map).toHaveCount(0);
  await expect(
    tiles.getByRole("link", { name: "Texas, 3 orders" }),
  ).toHaveAttribute("aria-current", "true");
};

export const checkWithoutWebGL = async ({ page }: { page: Page }) => {
  await page.addInitScript(disable);
  await page.reload();
  await enable(page);
  await expect(
    page.getByRole("region", { name: "Live orders map" }),
  ).toHaveCount(0);
  const texas = page.getByRole("link", { name: "Texas, 3 orders" });

  await texas.click();
  await expect(page).toHaveURL(/region=TX/);
};

test(
  "the live map flag shows selectable circles and retains the tiles",
  checkLiveMap,
);

test("the state tiles remain usable without WebGL 2", checkWithoutWebGL);

export const checkDialog = async ({ page }: { page: Page }) => {
  await page.goto("/orders?region=TX&page=2&tag=one&tag=two");
  const order = page.getByRole("link", { exact: true, name: "Order 12" });
  const dialog = page.getByRole("dialog", { exact: true, name: "Order 12" });

  await expect(order).toHaveAttribute(
    "href",
    "/orders/12?region=TX&page=2&tag=one&tag=two",
  );
  await order.click();
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("list", { name: "Items" }).getByRole("listitem"),
  ).toHaveCount(1);
  await expect(dialog.locator('[itemprop="orderQuantity"]')).toHaveText("2 ×");
  await expect(
    dialog.getByRole("link", { exact: true, name: "Lamp A" }),
  ).toHaveAttribute("href", "/products/1");
  await expect(dialog.locator('[itemprop="price"]')).toHaveText("$54.00");
  await expect(dialog.locator('[itemprop="priceCurrency"]')).toHaveAttribute(
    "content",
    "USD",
  );
  await expect(dialog.locator('[itemprop="customer"]')).toHaveText("Alex Reed");
  await expect(dialog.locator('[itemprop="addressLocality"]')).toHaveText(
    "Austin",
  );
  await expect(dialog.locator('[itemprop="addressRegion"]')).toHaveText("TX");
  await expect(
    dialog.locator('[itemprop="streetAddress"], [itemprop="postalCode"]'),
  ).toHaveCount(2);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL("/orders?region=TX&page=2&tag=one&tag=two");
  await order.click();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL("/orders?region=TX&page=2&tag=one&tag=two");
};

export const checkDeepLink = async ({ page }: { page: Page }) => {
  await page.goto("/orders/12");
  const dialog = page.getByRole("dialog", { exact: true, name: "Order 12" });

  await expect(dialog).toBeVisible();
  await expect(
    page.locator('[itemtype="https://schema.org/CollectionPage"]'),
  ).toHaveCount(1);
  await expect(page.locator('section[aria-label="Order ledger"]')).toHaveCount(
    1,
  );
  await expect(
    page.locator('ol[aria-label="Orders by state"] > li'),
  ).toHaveCount(51);
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page).toHaveURL("/orders");
  await expect(dialog).toHaveCount(0);
};

export const checkOutside = async ({ page }: { page: Page }) => {
  await page.goto("/orders/12?region=TX&page=2");
  const dialog = page.getByRole("dialog", { exact: true, name: "Order 12" });

  await expect(dialog).toBeVisible();
  await page.mouse.click(2, 2);
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL("/orders?region=TX&page=2");
};

export const checkDialogSettings = async ({ page }: { page: Page }) => {
  await page.goto("/orders?region=TX");
  await choose(page, "pt-BR", "default", "dark");
  await page.keyboard.press("Escape");
  await page.getByRole("link", { exact: true, name: "Pedido 12" }).click();
  const dialog = page.getByRole("dialog", { exact: true, name: "Pedido 12" });

  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("list", { name: "Itens" })).toBeVisible();
  await expect(dialog.locator('[itemprop="streetAddress"]')).toBeVisible();
  await expect(dialog).toHaveCSS("color-scheme", "dark");
  await expect(dialog.locator('[itemprop="price"]')).toContainText("54,00");
  await dialog.getByRole("button", { name: "Fechar" }).click();
  await expect(page).toHaveURL("/orders?region=TX");
};

// React Aria makes the page behind a modal inert. The close must take that away before
// React Aria gives the focus back to the opener, or the focus falls to the body.
export const checkFocusReturn = async ({ page }: { page: Page }) => {
  await page.goto("/orders");
  const link = page.getByRole("link", { exact: true, name: "Order 1" });

  await link.focus();
  await link.press("Enter");
  await expect(
    page.getByRole("dialog", { exact: true, name: "Order 1" }),
  ).toBeVisible();
  await expect(page.locator("[inert]")).not.toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(link).toBeFocused();
};

test(
  "rows open orders and both close actions preserve search parameters",
  checkDialog,
);

test(
  "an order deep link keeps the map and ledger behind the dialog",
  checkDeepLink,
);

test(
  "a press outside closes the order and retains the search parameters",
  checkOutside,
);

test(
  "order dialogs support Portuguese messages and dark mode",
  checkDialogSettings,
);

test(
  "Escape gives the focus back to the row after the page goes inert",
  checkFocusReturn,
);

export const holdAccess = (held: Route[], route: Route) => {
  held.push(route);
};

export const countAccess = (held: Route[]) => held.length;

export const checkRetainedAccess = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  const held: Route[] = [];
  await page.route(`${API_URL}/auth/me`, holdAccess.bind(undefined, held));
  await page.goto("/stock");
  const previous = page.getByRole("table", { name: "Stock by category" });
  const frame = page.locator('[itemtype="https://schema.org/WebPage"]');
  await expect(previous).toBeVisible();
  await expect.poll(countAccess.bind(undefined, held)).toBe(1);
  await page.getByRole("link", { exact: true, name: "Orders" }).click();
  await expect(previous).toBeVisible();
  await expect(frame).toHaveAttribute("aria-busy", "true");
  await expect(
    page.getByRole("heading", { exact: true, name: "Orders" }),
  ).toHaveCount(0);
  await held[0]?.fallback();
  await expect(
    page.getByRole("heading", { exact: true, name: "Orders" }),
  ).toBeVisible();
  await expect(
    page.getByRole("list", { name: "Orders by state" }).getByRole("listitem"),
  ).toHaveCount(51);
  await expect(previous).toHaveCount(0);
  await expect(frame).not.toHaveAttribute("aria-busy");
};

test(
  "Orders retains Stock and the busy frame until its access read completes",
  checkRetainedAccess,
);
