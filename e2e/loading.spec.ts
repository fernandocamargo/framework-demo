import { expect, test } from "@playwright/test";
import type { Page, Route, TestInfo } from "@playwright/test";

import { mockProducts } from "./fixtures/products.ts";
import { saveSettings } from "./fixtures/stock.ts";

export const hold = (held: Route[], route: Route) => {
  held.push(route);
};

export const release = (route: Route) => route.fallback();

export const checkFrame = async ({ page }: { page: Page }, info: TestInfo) => {
  await mockProducts(page);
  const held: Route[] = [];
  await page.route("**/assets/*.js", hold.bind(undefined, held));
  await page.goto("/products", { waitUntil: "commit" });
  const header = page.locator("#root > [aria-busy] > header");

  await expect(header).toBeVisible();
  await expect(header.getByRole("heading")).toHaveText("Stockroom");
  const dark = info.title.includes("dark");
  const paper = dark ? "oklch(0.165 0.018 92)" : "oklch(0.962 0.026 92)";
  await expect(page.locator("html")).toHaveCSS(
    "color-scheme",
    dark ? "dark" : "light",
  );
  await expect(page.locator("#root > [aria-busy]")).toHaveCSS(
    "background-color",
    paper,
  );
  await expect(page.locator("#root > [aria-busy] > main > p")).toHaveCSS(
    "animation-delay",
    "4s",
  );
  const printed = await header.boundingBox();
  const brand = await header.getByRole("heading").boundingBox();

  const footer = await page
    .locator("#root > [aria-busy] > footer")
    .boundingBox();

  const fine = await page.evaluate('matchMedia("(pointer: fine)").matches');
  const narrow = (page.viewportSize()?.width ?? 0) < 720;

  expect(printed?.height).toBe(fine ? 48 : 56);
  expect(footer?.height).toBe(narrow ? 56 : fine ? 40 : 52);
  await page.unroute("**/assets/*.js");
  await Promise.all(held.map(release));
  const frame = page.locator('[itemtype="https://schema.org/WebPage"]');
  await expect(frame.getByRole("heading", { name: "Stockroom" })).toBeVisible();
  await expect(page.locator('#root > [class~="components/root"]')).toHaveCSS(
    "background-color",
    paper,
  );
  expect(await frame.locator(":scope > header").boundingBox()).toEqual(printed);
  expect(
    (await frame.getByRole("heading", { name: "Stockroom" }).boundingBox())?.x,
  ).toBe(brand?.x);

  expect(
    await frame
      .locator(narrow ? ":scope > header > nav" : ":scope > footer")
      .boundingBox(),
  ).toEqual(footer);
};

export const checkEditor = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  const held: Route[] = [];
  await page.route(/\/api\/products\/1(?:\?|$)/, hold.bind(undefined, held));
  await page.goto("/products/1/edit");

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  await expect(editor).toBeVisible();
  await expect(
    editor.getByRole("textbox", { exact: true, name: "Title" }),
  ).toBeDisabled();
  await expect(editor.getByRole("status")).toHaveText("Reading the product…");
  await expect(
    editor.getByRole("spinbutton", { exact: true, name: "Price" }),
  ).toBeDisabled();
  await Promise.all(held.map(release));
  await expect(
    editor.getByRole("textbox", { exact: true, name: "Title" }),
  ).toHaveValue("Lamp A");
};

test("the document and app keep the same frame geometry", checkFrame);

test(
  "a direct editor load prints its form while the product waits",
  checkEditor,
);

export const read = (element: HTMLElement, time: number) => {
  element.style.setProperty("animation-fill-mode", "both", "important");

  for (const animation of element.getAnimations()) {
    animation.pause();
    animation.currentTime = time;
  }

  return {
    animation: getComputedStyle(element).animationName,
    visibility: getComputedStyle(element).visibility,
  };
};

export const checkThresholds = async ({ page }: { page: Page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await mockProducts(page);
  const held: Route[] = [];
  await page.route(/\/api\/products\?(?:.*)/, hold.bind(undefined, held));
  await page.goto("/products");
  const caption = page.locator('main > [aria-busy="true"] > header > output');
  await expect(caption).toHaveCount(1);
  expect(await caption.evaluate(read, 0)).toEqual({
    animation: "wait-enter",
    visibility: "hidden",
  });
  expect(await caption.evaluate(read, 121)).toEqual({
    animation: "wait-enter",
    visibility: "visible",
  });

  const longWait = page.getByText("This takes longer than usual.", {
    exact: true,
  });

  expect(await longWait.evaluate(read, 3999)).toEqual({
    animation: "wait-enter",
    visibility: "hidden",
  });
  expect(await longWait.evaluate(read, 4001)).toEqual({
    animation: "wait-enter",
    visibility: "visible",
  });
  await Promise.all(held.map(release));
  await expect(page.getByRole("heading", { name: "Lamp A" })).toBeVisible();
};

test("reduced motion keeps both CSS thresholds without drift", checkThresholds);

export const checkStatus = async ({ page }: { page: Page }) => {
  await page.clock.install();
  await mockProducts(page);
  const held: Route[] = [];
  await page.route(/\/api\/products\?(?:.*)/, hold.bind(undefined, held));
  await page.goto("/products");
  const caption = page.locator('main > [aria-busy="true"] > header > output');

  const longWait = page.getByText("This takes longer than usual.", {
    exact: true,
  });

  await expect(caption).toHaveCount(1);
  await caption.evaluate(read, 121);
  await page.clock.fastForward(4001);
  await longWait.evaluate(read, 4001);
  await expect(longWait).toBeVisible();
  await expect(page.getByRole("status")).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveText("Reading the catalogue…");
  await expect(longWait).not.toHaveAttribute("role");
  await expect(longWait).not.toHaveAttribute("aria-live");
  await Promise.all(held.map(release));
  await expect(page.getByRole("heading", { name: "Lamp A" })).toBeVisible();
};

test("a panel read held beyond four seconds exposes one status", checkStatus);

export const checkDarkFrame = async (
  { page }: { page: Page },
  info: TestInfo,
) => {
  await page.addInitScript(saveSettings);
  await checkFrame({ page }, info);
};

export const checkPhone = () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { height: 844, width: 390 },
  });
  test("the phone document keeps the app frame geometry", checkFrame);
  test("the dark phone document keeps the app frame geometry", checkDarkFrame);
};

test("the dark document keeps the app frame geometry", checkDarkFrame);

test.describe("phone loading", checkPhone);

export const inspectBand = (element: HTMLElement) =>
  getComputedStyle(element, "::after").display;

export const checkNoScript = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  await expect(page.locator("#root noscript strong")).toHaveText(
    "Stockroom needs JavaScript",
  );
  await expect(page.locator("#root noscript p")).toBeVisible();
  await expect(page.locator("#root noscript p")).toContainText(
    "Turn it on in the browser to use Stockroom.",
  );
  expect(await page.locator("#root header").evaluate(inspectBand)).toBe("none");
};

export const disableScripts = () => {
  test.use({ javaScriptEnabled: false });
  test(
    "the document explains disabled JavaScript immediately without a work band",
    checkNoScript,
  );
};

test.describe("without scripts", disableScripts);
