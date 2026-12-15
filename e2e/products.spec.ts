import { expect, test } from "@playwright/test";
import type { Page, Route } from "@playwright/test";
import { firstValueFrom, Subject } from "rxjs";

import { catalogue } from "../src/clients/dummyjson/fixtures.ts";
import { mockProducts } from "./fixtures/products.ts";
import { API_URL, enter, mockSession, open } from "./fixtures/session.ts";
import { saveSettings } from "./fixtures/stock.ts";

export const prepare = ({ page }: { page: Page }) => mockProducts(page);

export const rows = (page: Page, name = "Products") =>
  page.getByRole("list", { name }).getByRole("listitem");

export const checkList = async ({ page }: { page: Page }) => {
  await mockSession(page);
  await page.goto("/products");
  await enter(page);
  await expect(page.getByRole("status")).toHaveText(
    `${catalogue.length} products`,
  );
  await expect(rows(page)).toHaveCount(12);
  const first = rows(page).first();

  await expect(first.getByRole("heading")).toHaveText("Cable");
  await expect(first.locator("img")).toHaveAttribute(
    "src",
    catalogue[4]?.thumbnail ?? "",
  );
  await expect(first).toContainText("$5.00");
  await expect(first.getByTitle("Rated 4.2")).toBeVisible();
  await expect(rows(page).filter({ hasText: "Lamp A" })).toContainText("North");
  await expect(rows(page).filter({ hasText: "Lamp A" })).toContainText(
    "Out of stock",
  );
  await expect(rows(page).getByRole("button")).toHaveCount(24);
  await expect(
    rows(page)
      .filter({ hasText: "Lamp A" })
      .getByRole("button", { name: "Remove one from stock" }),
  ).toBeDisabled();
};

export const checkSearch = async ({ page }: { page: Page }) => {
  await page.goto("/products?page=2");
  await expect(rows(page)).toHaveCount(12);

  const previousTitles = await rows(page)
    .getByRole("heading")
    .allTextContents();

  await page.getByRole("searchbox", { name: "Search products" }).fill("lamp");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "3 products matching “lamp”",
  );
  await expect(rows(page).getByRole("heading")).toHaveText([
    "Lamp A",
    "Lamp B",
    "Lamp C",
  ]);
  await expect(page.getByRole("searchbox")).toHaveValue("lamp");
  expect(new URL(page.url()).searchParams.get("page")).toBeNull();
  await page.goBack();
  await expect(page.getByRole("searchbox")).toHaveValue("");
  await expect(rows(page).getByRole("heading")).toHaveText(previousTitles);
};

export const checkCategory = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  await page
    .getByRole("combobox", { exact: true, name: "Category" })
    .selectOption("lighting");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByRole("status")).toHaveText("3 products in Lighting");
  await expect(rows(page)).toHaveCount(3);
  await expect(
    page.getByRole("combobox", { exact: true, name: "Category" }),
  ).toHaveValue("lighting");
  await page.getByRole("searchbox").fill("brass");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "1 product matching “brass” in Lighting",
  );
  await expect(rows(page).getByRole("heading")).toHaveText(["Lamp A"]);
};

export const checkSort = async ({ page }: { page: Page }) => {
  await page.goto("/products?q=lamp&sort=price&order=asc");
  const sort = page.getByRole("combobox", { exact: true, name: "Sort" });

  await expect(sort).toHaveValue("price:asc");
  await sort.selectOption("price:desc");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(rows(page).getByRole("heading")).toHaveText([
    "Lamp B",
    "Lamp C",
    "Lamp A",
  ]);
  await expect(sort).toHaveValue("price:desc");
  await sort.selectOption("rating:desc");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(rows(page).getByRole("heading")).toHaveText([
    "Lamp A",
    "Lamp B",
    "Lamp C",
  ]);
  await sort.selectOption("stock:asc");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(rows(page).getByRole("heading")).toHaveText([
    "Lamp A",
    "Lamp B",
    "Lamp C",
  ]);
};

export const checkPaging = async ({ page }: { page: Page }) => {
  await page.goto(
    "/products?category=desks&q=desk&sort=price&order=desc&extra=keep",
  );
  const navigation = page.getByRole("navigation", { name: "Pages" });

  await expect(navigation).toContainText("Page 1 of 2");
  await expect(navigation.getByRole("link", { name: "Previous" })).toHaveCount(
    0,
  );

  const next = new URL(
    (await navigation
      .getByRole("link", { name: "Next" })
      .getAttribute("href")) ?? "",
    page.url(),
  );

  expect(Object.fromEntries(next.searchParams)).toEqual({
    category: "desks",
    extra: "keep",
    order: "desc",
    page: "2",
    q: "desk",
    sort: "price",
  });
  await navigation.getByRole("link", { name: "Next" }).click();
  await expect(rows(page)).toHaveCount(9);
  await expect(navigation).toContainText("Page 2 of 2");
  await expect(navigation.getByRole("link", { name: "Next" })).toHaveCount(0);
  await expect(page.getByRole("searchbox")).toHaveValue("desk");
  await navigation.getByRole("link", { name: "Previous" }).click();
  await expect(rows(page)).toHaveCount(12);
  await expect(navigation).toContainText("Page 1 of 2");
};

export const checkEmpty = async ({ page }: { page: Page }) => {
  await page.goto("/products?q=absent&category=lighting");
  await expect(page.getByRole("status")).toHaveText(
    "0 products matching “absent” in Lighting",
  );
  await expect(
    page.getByText("No product matches these filters."),
  ).toBeVisible();
  await expect(rows(page)).toHaveCount(0);
  await page.getByRole("link", { name: "Clear the filters" }).click();
  await expect(page).toHaveURL(/\/products$/);
  await expect(page.getByRole("status")).toHaveText(
    `${catalogue.length} products`,
  );
};

export const checkStockLink = async ({ page }: { page: Page }) => {
  await page.goto("/stock");

  const category = page
    .getByRole("table", { name: "Stock by category" })
    .getByRole("link", { name: "Lighting" });

  await expect(category).toHaveAttribute("href", "/products?category=lighting");
  await category.click();
  await expect(page.getByRole("status")).toHaveText("3 products in Lighting");
  await expect(
    page.getByRole("combobox", { exact: true, name: "Category" }),
  ).toHaveValue("lighting");
};

export const checkSettings = async ({ page }: { page: Page }) => {
  await page.addInitScript(saveSettings);
  await page.goto("/products?q=lamp&category=lighting&sort=price&order=desc");
  await open(page);
  await page
    .getByRole("button", { name: "Entrar como Emily (administradora)" })
    .click();
  await page.getByRole("button", { exact: true, name: "Sair" }).waitFor();
  await expect(page.getByRole("status")).toHaveText(
    "3 produtos com “lamp” em Lighting",
  );
  await expect(
    page.getByRole("searchbox", { name: "Buscar produtos" }),
  ).toHaveValue("lamp");
  await expect(
    page.getByRole("combobox", { exact: true, name: "Ordenar" }),
  ).toHaveValue("price:desc");
  await expect(rows(page, "Produtos").first()).toContainText(/US\$\s50,00/);
  await expect(
    rows(page, "Produtos")
      .first()
      .getByRole("button", { name: "Adicionar uma unidade ao estoque" }),
  ).toBeVisible();
  await expect(
    rows(page, "Produtos")
      .first()
      .getByRole("button", { name: "Remover uma unidade do estoque" }),
  ).toBeVisible();
  await expect(
    page.locator('[itemtype="https://schema.org/OfferCatalog"]'),
  ).toHaveCSS("color-scheme", "dark");
};

test.beforeEach(prepare);

test(
  "the catalogue shows a count, pictures, brands, prices, ratings and stock controls",
  checkList,
);

test("search applies through the address and resets the page", checkSearch);

test("category and text filters work together", checkCategory);

test("the sort select preserves its address value", checkSort);

test("paging keeps every other search parameter", checkPaging);

test("an empty search offers a link to clear the filters", checkEmpty);

test("Stock links each category to its filtered catalogue", checkStockLink);

test("the catalogue uses Brazilian Portuguese and dark mode", checkSettings);

export const checkWrite = async ({ page }: { page: Page }) => {
  const writing = new Subject<void>();
  await mockProducts(page, firstValueFrom(writing));
  await mockSession(page);
  await page.goto("/products?q=lamp");
  await enter(page);
  const row = rows(page).filter({ hasText: "Lamp A" });
  const count = row.locator('[itemprop="inventoryLevel"]');
  const add = row.getByRole("button", { name: "Add one to stock" });

  await expect(count).toHaveAttribute("value", "0");
  await add.click();
  await expect(count).toHaveAttribute("value", "1");
  await expect(add).toHaveAttribute("aria-busy", "true");
  await expect(add).toBeDisabled();
  writing.next();
  await expect(add).toBeEnabled();
  await expect(count).toHaveAttribute("value", "1");
  await page.reload();
  await expect(count).toHaveAttribute("value", "1");
  await row.getByRole("link", { exact: true, name: "Lamp A" }).click();
  await expect(
    page.getByRole("dialog").locator('[itemprop="inventoryLevel"]'),
  ).toHaveAttribute("value", "1");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);

  const remove = row.getByRole("button", { name: "Remove one from stock" });
  await remove.click();
  await expect(count).toHaveAttribute("value", "0");
  await expect(remove).toBeDisabled();
  await page.reload();
  await expect(count).toHaveAttribute("value", "0");
};

export const checkRefusal = async ({ page }: { page: Page }) => {
  const writing = new Subject<void>();
  await mockProducts(page, firstValueFrom(writing), true);
  await mockSession(page);
  await page.goto("/products?q=lamp");
  await enter(page);
  const row = rows(page).filter({ hasText: "Lamp A" });
  const count = row.locator('[itemprop="inventoryLevel"]');
  const add = row.getByRole("button", { name: "Add one to stock" });

  await expect(count).toHaveAttribute("value", "0");
  await add.click();
  await expect(count).toHaveAttribute("value", "1");
  writing.next();
  await expect(count).toHaveAttribute("value", "0");
  await expect(add).toBeEnabled();
  await expect(page.getByRole("alert")).toHaveCount(1);
  await expect(page.getByRole("alert")).toContainText(
    "The stock count was not saved. Try again.",
  );
};

test("a stock write shows immediately and survives a later read", checkWrite);

test(
  "a refused stock write restores the count and shows one toast",
  checkRefusal,
);

export const holdNavigation = (held: Route[], route: Route) => {
  held.push(route);
};

export const countNavigation = (held: Route[]) => held.length;

export const delayNavigation = async (
  page: Page,
  held: Route[],
  categories: Route[],
) => {
  await page.route(
    `${API_URL}/products?*`,
    holdNavigation.bind(undefined, held),
  );
  await page.route(
    `${API_URL}/products/categories`,
    holdNavigation.bind(undefined, categories),
  );
};

export const checkRetainedNavigation = async ({ page }: { page: Page }) => {
  await page.goto("/orders");
  const previous = page.getByRole("heading", { exact: true, name: "Orders" });
  await expect(previous).toBeVisible();
  const frame = page.locator('[itemtype="https://schema.org/WebPage"]');
  const held: Route[] = [];
  const categories: Route[] = [];
  await delayNavigation(page, held, categories);
  await page.getByRole("link", { exact: true, name: "Products" }).click();
  await expect.poll(countNavigation.bind(undefined, held)).toBe(1);
  await expect(previous).toBeVisible();
  await expect(frame).toHaveAttribute("aria-busy", "true");
  await expect(rows(page)).toHaveCount(0);
  await held[0]?.fallback();
  await expect(rows(page)).toHaveCount(12);
  await expect(previous).toHaveCount(0);
  await expect(frame).not.toHaveAttribute("aria-busy");
  await expect.poll(countNavigation.bind(undefined, categories)).toBe(1);
  await expect(
    page.locator(
      '[class~="components/app/routes/products/components/filters"][aria-busy="true"][inert]',
    ),
  ).toBeVisible();
  await categories[0]?.fallback();
  await expect(
    page.getByRole("combobox", { exact: true, name: "Category" }),
  ).toBeVisible();
};

export const checkRetainedBack = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  await expect(rows(page)).toHaveCount(12);
  await page.getByRole("link", { exact: true, name: "Orders" }).click();
  await expect(
    page.getByRole("heading", { exact: true, name: "Orders" }),
  ).toBeVisible();
  // Reload clears the query cache and preserves the completed Products history entry.
  await page.reload();
  const previous = page.getByRole("heading", { exact: true, name: "Orders" });
  await expect(previous).toBeVisible();
  const frame = page.locator('[itemtype="https://schema.org/WebPage"]');
  const held: Route[] = [];
  const categories: Route[] = [];
  await delayNavigation(page, held, categories);
  await page.goBack();
  await expect.poll(countNavigation.bind(undefined, held)).toBe(1);
  await expect(previous).toBeVisible();
  await expect(frame).toHaveAttribute("aria-busy", "true");
  await held[0]?.fallback();
  await expect(rows(page)).toHaveCount(12);
  await expect(previous).toHaveCount(0);
  await expect(frame).not.toHaveAttribute("aria-busy");
  await expect.poll(countNavigation.bind(undefined, categories)).toBe(1);
  await expect(
    page.locator(
      '[class~="components/app/routes/products/components/filters"][aria-busy="true"][inert]',
    ),
  ).toBeVisible();
  await categories[0]?.fallback();
  await expect(
    page.getByRole("combobox", { exact: true, name: "Category" }),
  ).toBeVisible();
};

test(
  "Products waits for its catalogue and keeps category loading local",
  checkRetainedNavigation,
);

test(
  "Back waits for the uncached catalogue and keeps category loading local",
  checkRetainedBack,
);
