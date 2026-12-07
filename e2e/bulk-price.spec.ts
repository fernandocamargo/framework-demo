import { expect, test } from "@playwright/test";
import type { Page, Request } from "@playwright/test";
import { firstValueFrom, Subject } from "rxjs";

import { pressPrimary } from "./fixtures/keyboard.ts";
import { mockEditor } from "./fixtures/product-editor.ts";
import { enter } from "./fixtures/session.ts";

export const isPriceWrite = (request: Request) =>
  request.method() === "PATCH" && /\/products\/\d+$/.test(request.url());

export const row = (page: Page) =>
  page
    .locator('[itemtype="https://schema.org/OfferCatalog"] > ul > li')
    .filter({ hasText: "Lamp A" });

export const open = async (page: Page, role = "Emily (admin)") => {
  await page.goto(
    "/products?q=lamp&category=lighting&sort=price:desc&extra=keep",
  );
  await enter(page, role);

  const link = page.getByRole("link", {
    exact: true,
    name: "Bulk price change",
  });

  await expect(link).toHaveAttribute(
    "href",
    "/products/bulk-price?q=lamp&category=lighting&sort=price:desc&extra=keep",
  );
  await link.click();

  const dialog = page.getByRole("dialog", {
    exact: true,
    name: "Bulk price change",
  });

  await dialog
    .getByRole("combobox", { exact: true, name: "Category" })
    .selectOption("lighting");
  await expect(
    dialog.getByRole("checkbox", { exact: true, name: "Lamp A" }),
  ).toBeChecked();
  await dialog.getByRole("checkbox", { exact: true, name: "Lamp B" }).uncheck();
  await dialog.getByRole("checkbox", { exact: true, name: "Lamp C" }).uncheck();
  await dialog
    .getByRole("button", { exact: true, name: "Next: the rule" })
    .click();
  await dialog
    .getByRole("combobox", { exact: true, name: "Direction" })
    .selectOption("increase");
  await dialog.getByRole("spinbutton", { exact: true, name: "By" }).fill("15");
  await dialog
    .getByRole("button", { exact: true, name: "Next: preview" })
    .click();
  await expect(dialog.getByRole("row", { name: /Lamp A/ })).toContainText(
    "$30.00",
  );
  await expect(dialog.getByRole("row", { name: /Lamp A/ })).toContainText(
    "$34.50",
  );

  return dialog;
};

export const verifySmall = async ({ page }: { page: Page }) => {
  const writing = new Subject<void>();
  await mockEditor(page, firstValueFrom(writing));
  const dialog = await open(page);
  await expect(
    dialog.getByRole("button", { exact: true, name: "Apply to 1" }),
  ).toBeEnabled();
  await dialog.focus();
  const request = page.waitForRequest(isPriceWrite);
  await pressPrimary(page, "Enter");
  await request;
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  await expect(row(page)).toContainText("$34.50");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeVisible();
  writing.next();
  await expect(dialog.getByRole("status")).toHaveText("1 price changed.");
  await dialog.getByRole("button", { exact: true, name: "Done" }).click();
  await expect(page).toHaveURL(
    /\/products\?q=lamp&category=lighting&sort=price:desc&extra=keep$/,
  );
  await expect(row(page)).toContainText("$34.50");
};

export const verifyLarge = async ({ page }: { page: Page }) => {
  await mockEditor(page);
  const requests: Request[] = [];
  page.on("request", requests.push.bind(requests));
  const dialog = await open(page, "Olivia (moderator)");
  await dialog.getByRole("button", { exact: true, name: "Apply to 1" }).click();
  const confirmation = page.getByRole("alertdialog");
  await expect(confirmation).toContainText(
    "Change these prices by more than 10%?",
  );
  expect(requests.filter(isPriceWrite)).toHaveLength(0);
  await confirmation
    .getByRole("button", { exact: true, name: "Back to the preview" })
    .click();
  await dialog.getByRole("button", { exact: true, name: "Apply to 1" }).click();
  await confirmation
    .getByRole("button", { exact: true, name: "Yes, apply it" })
    .click();
  await expect(dialog.getByRole("status")).toHaveText("1 price changed.");
  expect(requests.filter(isPriceWrite)).toHaveLength(1);
};

export const verifyRollback = async ({ page }: { page: Page }) => {
  const writing = new Subject<void>();
  await mockEditor(page, firstValueFrom(writing), true);
  const dialog = await open(page);
  const request = page.waitForRequest(isPriceWrite);
  await dialog.getByRole("button", { exact: true, name: "Apply to 1" }).click();
  await request;
  await expect(row(page)).toContainText("$34.50");
  writing.next();
  await expect(dialog.getByRole("status")).toHaveText(
    "0 prices changed, 1 failed.",
  );
  await expect(row(page)).toContainText("$30.00");
  await expect(dialog.getByRole("alert")).toContainText("Save refused.");
  await expect(
    dialog.getByRole("button", { exact: true, name: "Try the 1 failed again" }),
  ).toBeEnabled();
};

export const verifyPermission = async ({ page }: { page: Page }) => {
  await mockEditor(page);
  await page.goto("/products");
  await enter(page, "Avery (user)");
  await expect(
    page.getByRole("link", { exact: true, name: "Bulk price change" }),
  ).toHaveCount(0);
  const requests: Request[] = [];
  page.on("request", requests.push.bind(requests));
  await page.goto("/products/bulk-price?extra=keep");

  const dialog = page.getByRole("dialog", {
    exact: true,
    name: "Bulk price change",
  });

  await expect(dialog.getByRole("note")).toHaveText(
    "You are not granted price changes.",
  );
  await dialog
    .getByRole("button", { exact: true, name: "Next: the rule" })
    .click();
  await dialog
    .getByRole("button", { exact: true, name: "Next: preview" })
    .click();
  await expect(dialog.getByRole("button", { name: /^Apply to/ })).toHaveCount(
    0,
  );
  await dialog.focus();
  await pressPrimary(page, "Enter");
  await expect(dialog).toBeVisible();
  expect(requests.filter(isPriceWrite)).toHaveLength(0);
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/products\?extra=keep$/);
};

test(
  "a change below the limit updates prices before the answer and keeps the query",
  verifySmall,
);

test("a change above the flag needs a second confirmation", verifyLarge);

test("a refused price write restores the catalogue price", verifyRollback);

test(
  "a person without the price grant has no link and cannot confirm",
  verifyPermission,
);
