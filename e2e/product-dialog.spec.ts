import { expect, test } from "@playwright/test";
import type { Page, Route } from "@playwright/test";

import { catalogue, reviews } from "../src/clients/dummyjson/fixtures.ts";
import { mockProducts, serveProduct } from "./fixtures/products.ts";
import { saveSettings } from "./fixtures/stock.ts";

export const prepare = ({ page }: { page: Page }) => mockProducts(page);

export const checkReviews = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  await page.getByRole("link", { exact: true, name: "Lamp A" }).click();
  await expect(page).toHaveURL(/\/products\/1$/);
  const dialog = page.getByRole("dialog", { name: "Lamp A" });
  const section = dialog.getByRole("region", { name: "Reviews" });

  await expect(dialog).toBeVisible();
  await expect(section.getByRole("listitem")).toHaveCount(reviews.length);
  await expect(section.getByRole("heading")).toHaveText(
    "1 review, 5.0 on average",
  );
  await expect(section).toContainText("Alex Reed");
  await expect(section.locator("time")).toHaveText("Nov 1, 2026");
  await expect(
    dialog.getByRole("img", { name: "Lamp A, picture 1" }),
  ).toBeVisible();
  await expect(dialog.locator('[itemprop="price"]')).toHaveText("$30.00");
  await expect(dialog.locator('[itemprop="inventoryLevel"]')).toHaveText(
    "Out of stock",
  );
  await expect(dialog.getByRole("button")).toHaveText(["×Close"]);
  await expect(dialog.getByRole("button")).toHaveAccessibleName("Close");
  await expect(
    page.locator('[itemtype="https://schema.org/OfferCatalog"] > ul > li'),
  ).toHaveCount(12);
  await expect(
    section.locator('[itemprop="aggregateRating"] [itemprop="reviewCount"]'),
  ).toHaveAttribute("value", "1");
  await expect(
    section.locator('[itemprop="author"] [itemprop="name"]'),
  ).toHaveText("Alex Reed");
};

export const checkClosing = async ({ page }: { page: Page }) => {
  const query = "q=lamp&category=lighting&sort=price%3Adesc&page=1&extra=keep";
  const address = `/products?${query}`;

  await page.goto(address);
  const link = page.getByRole("link", { exact: true, name: "Lamp A" });

  await expect(link).toHaveAttribute("href", `/products/1?${query}`);
  await link.click();
  await expect(page.getByRole("dialog", { name: "Lamp A" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(address);
  await expect(page.getByRole("searchbox")).toHaveValue("lamp");
  await expect(
    page.getByRole("combobox", { exact: true, name: "Category" }),
  ).toHaveValue("lighting");
  await expect(
    page.getByRole("combobox", { exact: true, name: "Sort" }),
  ).toHaveValue("price:desc");
  await link.click();
  await page
    .getByRole("dialog", { name: "Lamp A" })
    .getByRole("button", { exact: true, name: "Close" })
    .click();
  await expect(page).toHaveURL(address);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await link.click();
  await expect(page.getByRole("dialog", { name: "Lamp A" })).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(page).toHaveURL(address);
  await expect(page.getByRole("dialog")).toHaveCount(0);
};

export const checkDeepLink = async ({ page }: { page: Page }) => {
  await page.goto("/products/4");
  const dialog = page.getByRole("dialog", { name: "Desk" });

  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("An oak writing desk.");
  await expect(dialog.locator('[itemprop="price"]')).toHaveText("$200.00");
  await expect(dialog.locator('[itemprop="inventoryLevel"]')).toHaveText(
    "Low: 2 left",
  );
  await expect(dialog.getByRole("region", { name: "Reviews" })).toHaveText(
    "No reviews yet",
  );
  await expect(dialog.locator('[itemprop="aggregateRating"]')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("dialog", { name: "Desk" })).toBeVisible();
  await page.getByRole("button", { exact: true, name: "Close" }).click();
  await expect(page).toHaveURL("/products");
};

export const refuseReviews = (route: Route) =>
  new URL(route.request().url()).searchParams.get("select") === "reviews"
    ? route.fulfill({
        headers: { "access-control-allow-origin": "*" },
        json: { message: "Reviews unavailable." },
        status: 400,
      })
    : serveProduct(route);

export const checkReviewFailure = async ({ page }: { page: Page }) => {
  await page.route(/\/api\/products\/1\?/, refuseReviews);
  await page.goto("/products/1");
  const dialog = page.getByRole("dialog", { name: "Lamp A" });
  const section = dialog.getByRole("region", { name: "Reviews" });

  await expect(section.getByRole("alert")).toContainText(
    "The reviews could not be read.",
  );
  await expect(dialog.locator('[itemprop="price"]')).toHaveText("$30.00");
  await page.unroute(/\/api\/products\/1\?/, refuseReviews);
  await section.getByRole("button", { name: "Try again" }).click();
  await expect(section.getByRole("listitem")).toHaveCount(reviews.length);
  await expect(section.getByRole("alert")).toHaveCount(0);
};

export const checkProductFailure = async ({ page }: { page: Page }) => {
  await page.goto("/products/999?q=lamp");

  const dialog = page.getByRole("alertdialog", {
    name: "This product does not exist",
  });

  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: "Back to the catalogue" }),
  ).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: "Back to the catalogue" }),
  ).toHaveAttribute("href", "/products?q=lamp");
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL("/products?q=lamp");
  await expect(page.getByRole("searchbox")).toHaveValue("lamp");
};

export const checkSettings = async ({ page }: { page: Page }) => {
  await page.addInitScript(saveSettings);
  await page.goto("/products/1");
  const dialog = page.getByRole("dialog", { name: "Lamp A" });
  const section = dialog.getByRole("region", { name: "Avaliações" });

  await expect(section.getByRole("heading")).toHaveText(
    "1 avaliação, média de 5,0",
  );
  await expect(section.locator("time")).toHaveText("1 de nov. de 2026");
  await expect(dialog.locator('[itemprop="price"]')).toHaveText(/US\$\s30,00/);
  await expect(dialog.locator('[itemprop="inventoryLevel"]')).toHaveText(
    "Esgotado",
  );
  await expect(
    dialog.getByRole("img", { name: "Lamp A, foto 1" }),
  ).toBeVisible();
  await expect(dialog).toHaveCSS("color-scheme", "dark");
  await dialog.getByRole("button", { name: "Fechar" }).click();
  await expect(page).toHaveURL("/products");
};

// React Aria makes the page behind a modal inert. The close must take that away before
// React Aria gives the focus back to the opener, or the focus falls to the body.
export const checkFocusReturn = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  const link = page.getByRole("link", { exact: true, name: "Lamp A" });

  await link.focus();
  await link.press("Enter");
  await expect(page.getByRole("dialog", { name: "Lamp A" })).toBeVisible();
  await expect(page.locator("[inert]")).not.toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(link).toBeFocused();
};

// The product detail's chunk is found by what it holds, as its file name changes with each build.
// It gets no answer, so the dialog stays in its loading state.
export const holdDetail = async (route: Route) => {
  const response = await route.fetch();
  const body = await response.text();

  if (!body.includes("gallery-next")) await route.fulfill({ body, response });
};

export const checkClosingWhileLoading = async ({ page }: { page: Page }) => {
  await page.route("**/assets/render-*.js", holdDetail);
  await page.goto("/products?q=lamp");
  await page.getByRole("link", { exact: true, name: "Lamp A" }).click();
  const dialog = page.getByRole("dialog");

  await expect(dialog).toContainText("Reading the product");
  await dialog.getByRole("button", { exact: true, name: "Close" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL("/products?q=lamp");
};

test.beforeEach(prepare);

test("a catalogue row opens a product with its own reviews", checkReviews);

test(
  "Escape, the close button and an outside press preserve every filter",
  checkClosing,
);

test("a deep link opens the product and survives a reload", checkDeepLink);

test(
  "the close button closes while the product detail's code loads",
  checkClosingWhileLoading,
);

test(
  "a reviews failure leaves the product visible and supports retry",
  checkReviewFailure,
);

test(
  "a product failure can close to the filtered catalogue",
  checkProductFailure,
);

test("the dialog uses Brazilian Portuguese and dark mode", checkSettings);

export const serveGalleryProduct = (route: Route) => {
  const { searchParams } = new URL(route.request().url());

  if (searchParams.get("select") === "reviews") return serveProduct(route);

  const first = catalogue[0];

  return route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: {
      ...first,
      images: [
        "https://placehold.co/400x400?text=1",
        "https://placehold.co/400x400?text=2",
        "https://placehold.co/400x400?text=3",
      ],
    },
  });
};

export const readOutsideGalleryTransitions = (): string[] => {
  const outside: string[] = [];

  for (const animation of document.getAnimations()) {
    const effect: (AnimationEffect & { pseudoElement?: null | string }) | null =
      animation.effect;

    const pseudo = effect?.pseudoElement ?? "";

    if (
      pseudo.startsWith("::view-transition") &&
      !pseudo.includes("(specimen-picture)")
    )
      outside.push(pseudo);
  }

  return outside;
};

export const checkGallery = async ({ page }: { page: Page }) => {
  await page.route(/\/api\/products\/1(?:\?|$)/, serveGalleryProduct);
  await page.goto("/products/1");
  const dialog = page.getByRole("dialog", { name: "Lamp A" });

  await expect(
    dialog.getByRole("img", { name: "Lamp A, picture 1" }),
  ).toBeVisible();
  await expect(dialog.locator("figcaption output")).toHaveText("1 / 3");
  await dialog.getByRole("button", { name: "Next picture" }).click();
  expect(await page.evaluate(readOutsideGalleryTransitions)).toEqual([]);
  await expect(
    dialog.getByRole("img", { name: "Lamp A, picture 2" }),
  ).toBeVisible();
  await expect(dialog.locator("figcaption output")).toHaveText("2 / 3");
  await dialog.getByRole("button", { name: "Previous picture" }).click();
  await expect(
    dialog.getByRole("img", { name: "Lamp A, picture 1" }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Lamp A, picture 3" }).click();
  await expect(
    dialog.getByRole("img", { name: "Lamp A, picture 3" }),
  ).toBeVisible();
  await expect(dialog.locator("figcaption output")).toHaveText("3 / 3");
  await expect(
    dialog.getByRole("button", { name: "Lamp A, picture 3" }),
  ).toHaveAttribute("aria-pressed", "true");
};

test(
  "Escape gives the focus back to the row after the page goes inert",
  checkFocusReturn,
);

test(
  "a multi-picture product supports next, previous, and contact-strip selection",
  checkGallery,
);
