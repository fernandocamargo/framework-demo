import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { pressPrimary } from "./fixtures/keyboard.ts";
import { mockProducts } from "./fixtures/products.ts";
import { saveSettings } from "./fixtures/stock.ts";

export const prepare = ({ page }: { page: Page }) => mockProducts(page);

// The shortcuts load after the first paint, and idle() waits for them.
export async function visit(page: Page, address: string) {
  await page.goto(address);
  await page.evaluate("window.__framework.idle()");
}

export async function checkLayers({ page }: { page: Page }) {
  await visit(page, "/products");
  const row = page.getByRole("link", { exact: true, name: "Lamp A" });
  await row.focus();
  await row.press("Enter");
  const route = page.getByRole("dialog", { name: "Lamp A" });
  const opener = route.getByRole("button", { exact: true, name: "Close" });
  await expect(route).toBeVisible();
  await opener.focus();
  await pressPrimary(page, "k");
  const palette = page.getByRole("dialog", { name: "Command palette" });
  await expect(palette).toBeVisible();
  await expect(palette.getByRole("searchbox")).toBeFocused();
  await expect(
    palette.getByRole("menuitem", { name: /Next page/ }),
  ).toHaveCount(0);
  await page.keyboard.down("Escape");
  await expect(palette).toHaveCount(0);
  await expect(opener).toBeFocused();
  await page.keyboard.down("Escape");
  await expect(route).toBeVisible();
  await page.keyboard.up("Escape");
  await page.keyboard.press("]");
  await page.keyboard.press("/");
  await expect(page).toHaveURL(/\/products\/1$/);
  await expect(opener).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(route).toHaveCount(0);
  await expect(row).toBeFocused();
}

export async function checkCatalogue({ page }: { page: Page }) {
  await visit(page, "/products?sort=price&order=asc");
  const search = page.getByRole("searchbox", { name: "Search products" });
  // The route registers its keys when it mounts.
  await expect(search).toBeVisible();
  await page.keyboard.press("/");
  await expect(search).toBeFocused();
  await search.press("/");
  await expect(search).toHaveValue("/");
  await search.fill("");
  await page.getByRole("heading", { exact: true, name: "Products" }).click();
  const pages = page.getByRole("navigation", { name: "Pages" });
  await page.keyboard.press("]");
  await expect(page).toHaveURL(/sort=price&order=asc&page=2/);
  // A paging key works on the page that shows: the previous page exists once page 2 shows.
  await expect(pages).toContainText("Page 2 of");
  await page.keyboard.press("[");
  await expect(page).toHaveURL(/sort=price&order=asc&page=1/);
  await expect(pages).toContainText("Page 1 of");
  await page.keyboard.press("[");
  await expect(page).toHaveURL(/page=1/);
}

export async function checkHelp({ page }: { page: Page }) {
  await visit(page, "/products");
  const opener = page.getByRole("button", { name: "Keyboard shortcuts" });
  await opener.focus();
  await page.keyboard.press("Shift+?");
  const dialog = page.getByRole("dialog", { name: "Keyboard shortcuts" });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("listitem").filter({ hasText: "Previous page" }),
  ).toContainText("Unavailable");
  await expect(
    dialog.getByRole("listitem").filter({ hasText: "Next page" }),
  ).toContainText("Available");
  await expect(
    dialog.getByRole("listitem").filter({ hasText: "Search the catalogue" }),
  ).toContainText("/");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
}

export async function checkPalette({ page }: { page: Page }) {
  await visit(page, "/products");
  const opener = page.getByRole("button", { name: "Command palette" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  await expect(
    dialog.getByRole("menuitem", { name: /Previous page/ }),
  ).toHaveAttribute("aria-disabled", "true");
  await dialog.getByRole("searchbox").fill("next page");
  await expect(dialog.getByRole("menuitem")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL(/page=2/);
  await pressPrimary(page, "k");
  await page
    .getByRole("dialog")
    .getByRole("searchbox")
    .fill("Search the catalogue");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("searchbox", { name: "Search products" }),
  ).toBeFocused();
}

export async function checkMessages({ page }: { page: Page }) {
  await page.addInitScript(saveSettings);
  await visit(page, "/products");
  await page.getByRole("button", { name: "Atalhos do teclado" }).click();
  const help = page.getByRole("dialog", { name: "Atalhos do teclado" });
  await expect(help).toContainText("Pesquisar no catálogo");
  await expect(
    help.getByRole("listitem").filter({ hasText: "Página anterior" }),
  ).toContainText("Indisponível");
  await expect(help).toHaveCSS("color-scheme", "dark");
  await help.getByRole("button", { name: "Fechar" }).click();
  await pressPrimary(page, "k");
  const palette = page.getByRole("dialog", { name: "Paleta de comandos" });
  await palette
    .getByRole("searchbox", { name: "Pesquisar comandos" })
    .fill("Próxima");
  await expect(palette.getByRole("menuitem")).toHaveCount(1);
}

test.beforeEach(prepare);

test(
  "route dialog then palette: one Escape per layer, held Escape, focus and page suspension",
  checkLayers,
);

test(
  "catalogue focus and paging keys preserve filters and leave typing to fields",
  checkCatalogue,
);

test(
  "question mark lists translated live keys and their availability",
  checkHelp,
);

test(
  "the palette filters commands and runs paging and focus handlers",
  checkPalette,
);

test(
  "the dialogs use Brazilian Portuguese messages and dark mode",
  checkMessages,
);

export async function checkMobileFlagsEscape({ page }: { page: Page }) {
  await page.setViewportSize({ height: 844, width: 390 });
  await visit(page, "/products");
  await page
    .locator('button[popovertarget="tools"]:not([popovertargetaction])')
    .click();
  await page.getByRole("button", { name: "Feature flags" }).click();
  const dialog = page.getByRole("dialog", { name: "Feature flags" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(page.locator("[inert]")).toHaveCount(0);
}

test(
  "mobile feature flags release inert content on Escape",
  checkMobileFlagsEscape,
);
