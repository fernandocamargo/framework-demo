import {
  checkMicrodata,
  vocabulary,
} from "@everything-dies/death-by-a-thousand-cuts/microdata";
import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { mockFaults } from "./fixtures/lab.ts";
import { mockOrders } from "./fixtures/orders.ts";
import { mockProducts } from "./fixtures/products.ts";
import { mockSession } from "./fixtures/session.ts";
import { choose, open as openPreferences } from "./fixtures/settings.ts";

export const panel = (page: Page) =>
  page.getByRole("complementary", { name: /^(Guided tour|Tour guiado)$/ });

export const forward = (page: Page) =>
  panel(page).locator("menu li").last().getByRole("button");

export const rows = (page: Page) =>
  page
    .getByRole("list", { name: /^(Products|Produtos)$/ })
    .getByRole("listitem");

export const lab = (page: Page) =>
  page.getByRole("button", { name: /^(Network lab|Laboratório de rede)/ });

export const open = async (
  page: Page,
  pathname = "/products",
  refuses = false,
) => {
  await mockProducts(page);
  await mockOrders(page);
  await mockSession(page, refuses);
  await mockFaults(page);
  await page.goto(pathname);
  await expect(
    page.getByRole("button", { name: "Take the tour" }),
  ).toBeVisible();
  // The shortcuts load after the first paint, and idle() waits for them.
  await page.evaluate("window.__framework.idle()");
};

export async function verifyStarting({ page }: { page: Page }) {
  await open(page, "/orders");
  await expect(rows(page)).toHaveCount(0);
  await page.getByRole("button", { name: "Take the tour" }).click();
  await expect(panel(page)).toBeVisible();
  await expect(
    panel(page).getByRole("heading", { name: "The address holds the filters" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/products\?sort=price:desc$/);
  await expect(rows(page)).toHaveCount(12);
  await expect(
    panel(page).getByRole("button", { exact: true, name: "Back" }),
  ).toBeDisabled();
  await panel(page).getByRole("button", { name: "Close the tour" }).click();
  await expect(panel(page)).toHaveCount(0);
  await expect(page).toHaveURL(/\/products$/);
}

export async function verifyWalking({ page }: { page: Page }) {
  await open(page);
  await page.getByRole("button", { name: "Take the tour" }).click();
  await expect(page).toHaveURL(/sort=price:desc/);
  await expect(rows(page)).toHaveCount(12);
  await forward(page).click();
  await expect(
    page.getByRole("dialog", { exact: true, name: "Desk" }),
  ).toBeVisible();
  await expect(panel(page)).toBeVisible();
  await forward(page).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(/page=2/);
  await expect(lab(page).locator("data")).toHaveText("1");
  await expect(rows(page)).toHaveCount(12);
  await forward(page).click();
  await expect(page).toHaveURL(/page=3/);
  await expect(
    page.getByRole("alert").getByRole("button", { name: "Try again" }),
  ).toBeVisible();
  await forward(page).click();
  await expect(rows(page)).toHaveCount(12);
  await forward(page).click();
  await expect(page.getByRole("banner")).toContainText("Emily");
  await forward(page).click();
  await expect(
    rows(page).getByRole("button", { name: "Add one to stock" }),
  ).toHaveCount(12);
  await page
    .getByRole("button", { exact: true, name: "Feature flags" })
    .click();
  const flags = page.getByRole("dialog", { name: "Feature flags" });
  await expect(
    flags.getByRole("combobox", { name: "Stock count in the rows" }),
  ).toHaveValue("everyone");
  await flags.getByRole("button", { exact: true, name: "Close" }).click();
  expect(await page.evaluate(checkMicrodata, vocabulary)).toEqual([]);
  await forward(page).click();
  await openPreferences(page);
  await expect(
    page
      .getByRole("group", { name: /^(Skin|Visual)$/ })
      .getByRole("button", { exact: true, name: "atelier" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await forward(page).click();
  await expect(
    panel(page).getByRole("heading", { name: "O idioma muda no lugar" }),
  ).toBeVisible();
  await forward(page).click();
  await expect(
    panel(page).getByRole("heading", { name: "Fim do tour" }),
  ).toBeVisible();
  await forward(page).click();
  await expect(panel(page)).toHaveCount(0);
  await openPreferences(page);
  await expect(
    page
      .getByRole("group", { name: /^(Skin|Visual)$/ })
      .getByRole("button", { exact: true, name: "default" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("button", { name: "Take the tour" }),
  ).toBeVisible();
  await expect(lab(page).locator("data")).toHaveCount(0);
  await expect(page.getByRole("banner")).toContainText("Emily");
}

export async function verifyLeaving({ page }: { page: Page }) {
  await open(page);
  await page.getByRole("button", { name: "Take the tour" }).click();
  await forward(page).click();
  await forward(page).click();
  await forward(page).click();
  await expect(lab(page).locator("data")).toHaveText("1");
  await panel(page).getByRole("button", { name: "Close the tour" }).click();
  await expect(panel(page)).toHaveCount(0);
  await expect(lab(page).locator("data")).toHaveCount(0);
  await expect(rows(page)).toHaveCount(12);
  await expect(page).toHaveURL(/\/products$/);
}

export async function verifyKeys({ page }: { page: Page }) {
  await open(page);
  await page.keyboard.press(".");
  await expect(panel(page)).toHaveCount(0);
  await page.keyboard.press("t");
  await expect(panel(page)).toBeVisible();
  await page.keyboard.press("t");
  await expect(panel(page)).toBeVisible();
  await page.keyboard.press(",");
  await expect(
    panel(page).getByRole("heading", { name: "The address holds the filters" }),
  ).toBeVisible();
  await page.keyboard.press(".");
  await expect(
    page.getByRole("dialog", { exact: true, name: "Desk" }),
  ).toBeVisible();
  await page.keyboard.press(".");
  await expect(page).toHaveURL(/\/products\/4\?sort=price:desc$/);
  await expect(
    panel(page).getByRole("heading", { name: "A product opens over the list" }),
  ).toBeVisible();
  await page.keyboard.press(",");
  await expect(page).toHaveURL(/\/products\/4\?sort=price:desc$/);
  await forward(page).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(/page=2/);
  await page.keyboard.press(",");
  await expect(
    page.getByRole("dialog", { exact: true, name: "Desk" }),
  ).toBeVisible();
  await panel(page).getByRole("button", { name: "Close the tour" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(panel(page)).toHaveCount(0);
  await page.getByRole("searchbox", { name: "Search products" }).fill("t");
  await expect(panel(page)).toHaveCount(0);
  await page.getByRole("button", { name: "Take the tour" }).click();
  await expect(panel(page)).toBeVisible();
}

export async function verifyFaultResetOnStart({ page }: { page: Page }) {
  await open(page, "/orders");
  await lab(page).click();
  await page.getByRole("radio", { name: /^500$/ }).click();
  await page.getByRole("button", { name: "Close the network lab" }).click();
  await expect(lab(page).locator("data")).toHaveText("1");
  await page.getByRole("button", { name: "Take the tour" }).click();
  await expect(panel(page)).toBeVisible();
  await expect(lab(page).locator("data")).toHaveCount(0);
  await expect(rows(page)).toHaveCount(12);
}

export async function verifyRestoration({ page }: { page: Page }) {
  await open(page);
  await choose(page, "pt-BR", "default", "dark");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Fazer o tour" }).click();
  await forward(page).click();
  await forward(page).click();
  await forward(page).click();
  await forward(page).click();
  await forward(page).click();
  await forward(page).click();
  await forward(page).click();
  await openPreferences(page);
  await expect(
    page
      .getByRole("group", { name: /^(Skin|Visual)$/ })
      .getByRole("button", { exact: true, name: "atelier" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await panel(page).getByRole("button", { name: "Fechar o tour" }).click();
  await openPreferences(page);
  await expect(
    page
      .getByRole("group", { name: /^(Skin|Visual)$/ })
      .getByRole("button", { exact: true, name: "default" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await expect(
    page.getByRole("button", { name: "Fazer o tour" }),
  ).toBeVisible();
}

export async function verifySignInFailure({ page }: { page: Page }) {
  await open(page, "/products", true);
  await page.getByRole("button", { name: "Take the tour" }).click();
  await forward(page).click();
  await forward(page).click();
  await forward(page).click();
  await forward(page).click();
  await forward(page).click();
  await expect(panel(page).getByRole("alert")).toContainText(
    "Could not sign in:",
  );
  await expect(
    panel(page).getByRole("heading", { name: "An admin signs in" }),
  ).toBeVisible();
  await panel(page).getByRole("button", { name: "Close the tour" }).click();
  await expect(panel(page)).toHaveCount(0);
}

test("starting on orders shows the filtered catalogue", verifyStarting);

test(
  "each tour step performs its action and Finish restores the page",
  verifyWalking,
);

test(
  "leaving during faults disables the lab and closes the panel",
  verifyLeaving,
);

test(
  "tour shortcuts pause in product dialogs and ignore text input",
  verifyKeys,
);

test(
  "leaving restores the appearance selected before Start",
  verifyRestoration,
);

test(
  "a refused demo sign-in reports its reason and permits leaving",
  verifySignInFailure,
);

test(
  "starting the tour clears active lab faults before loading the catalogue",
  verifyFaultResetOnStart,
);
