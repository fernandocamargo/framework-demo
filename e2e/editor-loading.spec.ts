import { expect, test } from "@playwright/test";
import type { Page, Route } from "@playwright/test";
import { firstValueFrom, Subject } from "rxjs";

import { mockEditor } from "./fixtures/product-editor.ts";

export const hold = (held: Route[], ready: Subject<void>, route: Route) => {
  held.push(route);
  ready.next();
};

export const release = (route: Route) => route.fallback();

export const focus = (input: HTMLElement) => input.focus();

export const observe = (input: HTMLElement) => {
  const clicks: Event[] = [];
  input.addEventListener("click", clicks.push.bind(clicks));

  return clicks;
};

export const count = (clicks: Event[]) => clicks.length;

export const matches = (node: Element, previous: Element | null) =>
  node === previous;

export const inspect = (input: HTMLInputElement) => {
  input.focus();

  return {
    disabled: input.matches(":disabled"),
    focused: document.activeElement === input,
    invalid: input.getAttribute("aria-invalid"),
    value: input.value,
  };
};

export async function verify({ page }: { page: Page }) {
  await mockEditor(page);
  const products: Route[] = [];
  const catalogue: Route[] = [];
  const productReady = new Subject<void>();
  const catalogueReady = new Subject<void>();
  const productArrival = firstValueFrom(productReady);
  const catalogueArrival = firstValueFrom(catalogueReady);
  await page.route(
    /\/api\/products\/1(?:\?|$)/,
    hold.bind(undefined, products, productReady),
  );
  await page.route(
    /\/api\/products\?(?:.*)/,
    hold.bind(undefined, catalogue, catalogueReady),
  );
  await page.goto("/products/1/edit");

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  const title = editor.getByRole("textbox", { exact: true, name: "Title" });
  await expect(title).toBeDisabled();
  expect(await title.evaluate(inspect)).toEqual({
    disabled: true,
    focused: false,
    invalid: null,
    value: "",
  });
  await expect(
    editor.getByRole("spinbutton", { exact: true, name: "Price" }),
  ).toBeDisabled();
  await expect(editor.getByRole("status")).toHaveText("Reading the product…");
  const printed = await editor.locator("form").elementHandle();
  await productArrival;
  await Promise.all(products.map(release));

  // Label lookup includes the inert form while the catalogue still owns its placeholder.
  const stock = editor.getByLabel("Stock", { exact: true });
  await expect(stock).toHaveAttribute("aria-invalid", "false");
  const temporary = await stock.elementHandle();
  const value = await stock.inputValue();
  const clicks = await stock.evaluateHandle(observe);
  await stock.evaluate(focus);
  await expect(stock).not.toBeFocused();
  const bounds = await stock.boundingBox();

  if (!bounds) throw new Error("The printed stock field must have a box.");

  await page.mouse.click(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.keyboard.insertText("1.5");
  expect(await clicks.evaluate(count)).toBe(0);
  await expect(stock).toHaveValue(value);
  await expect(
    editor.getByRole("heading", { exact: true, name: "Edit product" }),
  ).toBeVisible();
  await catalogueArrival;
  await Promise.all(catalogue.map(release));
  await expect(
    page.getByRole("list", { exact: true, name: "Products" }),
  ).toBeVisible();
  const ready = editor.getByRole("spinbutton", { exact: true, name: "Stock" });
  await expect(ready).toBeEnabled();
  expect(await ready.evaluate(matches, temporary)).toBe(false);
  expect(await editor.locator("form").evaluate(matches, printed)).toBe(false);
  await ready.fill("1.5");
  await ready.press("Tab");

  const message = editor.getByText(
    "Enter a whole stock count, for example 12.",
    { exact: true },
  );

  await expect(message).toBeVisible();
  await expect(ready).toHaveAttribute("aria-invalid", "true");
  await expect(ready).toHaveAccessibleDescription(
    "Enter a whole stock count, for example 12.",
  );
}

test(
  "the temporary editor excludes interaction until the catalogue replaces it",
  verify,
);
