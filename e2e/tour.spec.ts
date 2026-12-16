import {
  checkMicrodata,
  vocabulary,
} from "@everything-dies/death-by-a-thousand-cuts/microdata";
import { expect, test } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

import { mockFaults } from "./fixtures/lab.ts";
import { mockOrders } from "./fixtures/orders.ts";
import { mockProducts } from "./fixtures/products.ts";
import { mockReport } from "./fixtures/report.ts";
import { mockSession } from "./fixtures/session.ts";
import { choose, open as openPreferences } from "./fixtures/settings.ts";

export const panel = (page: Page) =>
  page.getByRole("complementary", { name: /^(Guided tour|Tour guiado)$/ });

export const forward = (page: Page) =>
  panel(page).locator("menu li").last().getByRole("button");

export const backward = (page: Page) =>
  panel(page).locator("menu li").nth(-2).getByRole("button");

export const rows = (page: Page) =>
  page
    .getByRole("list", { name: /^(Products|Produtos)$/ })
    .getByRole("listitem");

export const lab = (page: Page) =>
  page.getByRole("button", { name: /^(Network lab|Laboratório de rede)/ });

type Box = { height: number; width: number; x: number; y: number };

const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.width &&
  a.x + a.width > b.x &&
  a.y < b.y + b.height &&
  a.y + a.height > b.y;

const measure = async (locator: Locator): Promise<Box> => {
  await expect(locator).toBeVisible();
  const box = await locator.boundingBox();

  if (!box) throw new Error("Missing bounding box for visible locator");

  return box;
};

export const open = async (
  page: Page,
  pathname = "/products",
  refuses = false,
) => {
  await mockProducts(page);
  await mockOrders(page);
  await mockReport(page);
  await mockSession(page, refuses);
  await mockFaults(page);
  await page.goto(pathname);
  const tour = page.getByRole("button", { name: "Take the tour" });
  const more = page.getByRole("button", { name: "More" });
  await expect(tour.or(more).first()).toBeVisible();
  // The shortcuts load after the first paint, and idle() waits for them.
  await page.evaluate("window.__framework.idle()");
};

export async function verifyStarting({ page }: { page: Page }) {
  await open(page, "/orders");
  await expect(rows(page)).toHaveCount(0);
  const launcher = page.getByRole("button", { name: "Take the tour" });
  await launcher.click();
  await expect(panel(page)).toBeVisible();
  await expect(launcher).toHaveAttribute("aria-expanded", "true");
  await expect(launcher).not.toHaveAttribute("aria-busy", "true");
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
  await expect(panel(page)).toHaveAttribute("data-step", "address");

  // 2. product
  await forward(page).click();
  const desk = page.getByRole("dialog", { exact: true, name: "Desk" });
  await expect(desk).toBeVisible();
  await expect(panel(page)).toHaveAttribute("data-step", "product");
  const panelBox = await measure(panel(page));
  const modalBox = await measure(page.locator(".react-aria-Modal"));
  expect(overlaps(panelBox, modalBox)).toBe(false);

  // 3. report
  await forward(page).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(/\/report$/);
  await expect(panel(page)).toHaveAttribute("data-step", "report");
  await expect(
    page.getByRole("table", { name: "USD reference rates" }),
  ).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Latest BTC/USD trades" }),
  ).toBeVisible();

  // 4. slow
  await forward(page).click();
  await expect(page).toHaveURL(/page=2/);
  await expect(panel(page)).toHaveAttribute("data-step", "slow");
  await expect(lab(page).locator("data")).toHaveText("1");
  await expect(rows(page)).toHaveCount(12);

  // 5. failing
  await forward(page).click();
  await expect(page).toHaveURL(/page=3/);
  await expect(panel(page)).toHaveAttribute("data-step", "failing");
  await expect(
    page.getByRole("alert").getByRole("button", { name: "Try again" }),
  ).toBeVisible();

  // 6. person
  await forward(page).click();
  await expect(panel(page)).toHaveAttribute("data-step", "person");
  await expect(rows(page)).toHaveCount(12);
  await expect(lab(page).locator("data")).toHaveCount(0);
  await expect(page.getByRole("banner")).toContainText("Emily");

  // 7. flag
  await forward(page).click();
  await expect(panel(page)).toHaveAttribute("data-step", "flag");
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

  // 8. skin (atelier)
  await forward(page).click();
  await expect(panel(page)).toHaveAttribute("data-step", "skin");
  await openPreferences(page);
  await expect(
    page
      .getByRole("group", { name: /^(Skin|Visual)$/ })
      .getByRole("button", { exact: true, name: "atelier" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(panel(page)).toBeVisible();

  // 9. monolith (/report cockpit render skin)
  await forward(page).click();
  await expect(panel(page)).toHaveAttribute("data-step", "monolith");
  await expect(page).toHaveURL(/\/report$/);
  await expect(page.locator('[data-render-skin="monolith"]')).toBeVisible();
  await openPreferences(page);
  await expect(
    page
      .getByRole("group", { name: /^(Skin|Visual)$/ })
      .getByRole("button", { exact: true, name: "monolith" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(panel(page)).toBeVisible();

  // 10. language (pt-BR) + Finish
  await forward(page).click();
  await expect(panel(page)).toHaveAttribute("data-step", "language");
  await expect(
    panel(page).getByRole("heading", { name: "O idioma muda no lugar" }),
  ).toBeVisible();
  await expect(forward(page)).toHaveText("Concluir");
  await forward(page).click();
  await expect(panel(page)).toHaveCount(0);
  await expect(page).toHaveURL(/\/products$/);
  await openPreferences(page);
  await expect(
    page
      .getByRole("group", { name: /^(Skin|Visual)$/ })
      .getByRole("button", { exact: true, name: "default" }),
  ).toHaveAttribute("aria-pressed", "true");
  const tour = page.getByRole("button", { name: "Take the tour" });
  const more = page.getByRole("button", { name: "More" });
  await expect(tour.or(more).first()).toBeVisible();
  await expect(lab(page).locator("data")).toHaveCount(0);
  await expect(page.getByRole("banner")).toContainText("Emily");
}

export async function verifyLeaving({ page }: { page: Page }) {
  await open(page);
  await page.getByRole("button", { name: "Take the tour" }).click();
  await forward(page).click();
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
  const desk = page.getByRole("dialog", { exact: true, name: "Desk" });
  await expect(desk).toBeVisible();
  // Shortcuts pause while the route modal is open, and Escape closes the modal first.
  await page.keyboard.press(".");
  await expect(page).toHaveURL(/\/products\/4\?sort=price:desc$/);
  await expect(
    panel(page).getByRole("heading", { name: "A product opens over the list" }),
  ).toBeVisible();
  await page.keyboard.press(",");
  await expect(page).toHaveURL(/\/products\/4\?sort=price:desc$/);
  await page.keyboard.press("Escape");
  await expect(desk).toHaveCount(0);
  await expect(panel(page)).toBeVisible();

  await forward(page).click();
  await expect(page).toHaveURL(/\/report$/);
  await page.keyboard.press(",");
  await expect(desk).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(desk).toHaveCount(0);
  await expect(panel(page)).toBeVisible();

  // Escape with no modal dialog open closes the tour cleanly.
  await page.keyboard.press("Escape");
  await expect(panel(page)).toHaveCount(0);
  await expect(page).toHaveURL(/\/products$/);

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

export async function verifyBackRestoration({ page }: { page: Page }) {
  await open(page);
  await page.getByRole("button", { name: "Take the tour" }).click();

  for (let i = 0; i < 9; i += 1) await forward(page).click();

  await expect(panel(page)).toHaveAttribute("data-step", "language");
  await expect(
    panel(page).getByRole("heading", { name: "O idioma muda no lugar" }),
  ).toBeVisible();

  // Back from language -> monolith restores en-US locale.
  await backward(page).click();
  await expect(panel(page)).toHaveAttribute("data-step", "monolith");
  await expect(
    panel(page).getByRole("heading", { name: "Skins can reshape layout too" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/report$/);

  // Back from monolith -> skin returns to /products?sort=price:desc with atelier skin.
  await backward(page).click();
  await expect(panel(page)).toHaveAttribute("data-step", "skin");
  await expect(page).toHaveURL(/\/products\?sort=price:desc$/);

  // Back from skin -> flag restores starting default skin.
  await backward(page).click();
  await expect(panel(page)).toHaveAttribute("data-step", "flag");
  await openPreferences(page);
  await expect(
    page
      .getByRole("group", { name: /^(Skin|Visual)$/ })
      .getByRole("button", { exact: true, name: "default" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(panel(page)).toBeVisible();
}

export async function verifyRestoration({ page }: { page: Page }) {
  await open(page);
  await choose(page, "pt-BR", "default", "dark");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Fazer o tour" }).click();

  for (let i = 0; i < 7; i += 1) await forward(page).click();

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

  for (let i = 0; i < 5; i += 1) await forward(page).click();

  await expect(panel(page)).toHaveAttribute("data-step", "person");
  await expect(panel(page).getByRole("alert")).toContainText(
    "Could not sign in:",
  );
  await expect(
    panel(page).getByRole("heading", { name: "An admin signs in" }),
  ).toBeVisible();
  await expect(panel(page).locator('[itemprop="text"]')).not.toContainText(
    "Emily signs in with the admin account",
  );
  // Stepping past person clears the error so it never leaks to later steps.
  await forward(page).click();
  await expect(panel(page)).toHaveAttribute("data-step", "flag");
  await expect(panel(page).getByRole("alert")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(panel(page)).toHaveCount(0);
}

export async function verifyMobileMoreDrawer({ page }: { page: Page }) {
  await page.setViewportSize({ height: 844, width: 390 });
  await open(page);
  const more = page.getByRole("button", { name: "More" });
  await more.click();
  const tools = page.locator("#tools");
  await expect(tools).toHaveCount(1);
  await expect(page.locator("#tools:popover-open")).toBeVisible();

  const launcher = tools.getByRole("button", { name: "Take the tour" });
  await launcher.click();
  await expect(panel(page)).toBeVisible();
  await expect(page.locator("#tools:popover-open")).toHaveCount(0);
  await expect(
    tools.locator('button[data-tour-open="true"]'),
  ).not.toHaveAttribute("aria-busy", "true");
}

for (const [skin, viewport] of [
  ["default", { height: 800, width: 1280 }],
  ["default", { height: 1024, width: 820 }],
  ["default", { height: 844, width: 390 }],
  ["atelier", { height: 800, width: 1280 }],
  ["atelier", { height: 1024, width: 820 }],
  ["atelier", { height: 844, width: 390 }],
  ["saas", { height: 800, width: 1280 }],
  ["saas", { height: 1024, width: 820 }],
  ["saas", { height: 844, width: 390 }],
  ["monolith", { height: 800, width: 1280 }],
  ["monolith", { height: 1024, width: 820 }],
  ["monolith", { height: 844, width: 390 }],
] as const) {
  test(`tour has 0px chrome overlap in ${skin} at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.addInitScript((name) => {
      localStorage.setItem(
        "persist:stockroom-session",
        JSON.stringify({
          _persist: JSON.stringify({ rehydrated: true, version: 1 }),
          "settings/style/mode": JSON.stringify("light"),
          "settings/style/skin": JSON.stringify(name),
        }),
      );
    }, skin);
    await open(page);

    const more = page.getByRole("button", { name: "More" });
    const drawer = await more.isVisible();

    if (drawer && !(await page.locator("#tools:popover-open").count()))
      await more.click();

    await page.getByRole("button", { name: "Take the tour" }).click();

    if (drawer)
      await expect(page.locator("#tools:popover-open")).toHaveCount(0);

    const tourBox = await measure(panel(page));
    expect(tourBox.x).toBeGreaterThanOrEqual(0);
    expect(tourBox.y).toBeGreaterThanOrEqual(0);
    expect(tourBox.x + tourBox.width).toBeLessThanOrEqual(viewport.width);
    expect(tourBox.y + tourBox.height).toBeLessThanOrEqual(viewport.height);

    const header = page.locator("header").first();

    if (await header.isVisible())
      expect(overlaps(tourBox, await measure(header))).toBe(false);

    const nav = page.locator("header > nav");

    if (await nav.isVisible())
      expect(overlaps(tourBox, await measure(nav))).toBe(false);

    const footer = page.locator("footer");

    if (!drawer && (await footer.isVisible()))
      expect(overlaps(tourBox, await measure(footer))).toBe(false);
  });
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
  "tour shortcuts pause in product dialogs, Escape closes tour cleanly, and inputs are ignored",
  verifyKeys,
);

test("Back restores previous skin, locale, and route", verifyBackRestoration);

test(
  "leaving restores the appearance selected before Start",
  verifyRestoration,
);

test(
  "a refused demo sign-in reports non-contradictory copy, clears error on exit, and permits leaving",
  verifySignInFailure,
);

test(
  "starting the tour clears active lab faults before loading the catalogue",
  verifyFaultResetOnStart,
);

test(
  "mobile More drawer closes when launching the tour",
  verifyMobileMoreDrawer,
);
