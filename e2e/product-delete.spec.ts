import { expect, test } from "@playwright/test";
import type { Page, Request } from "@playwright/test";
import { firstValueFrom, Subject } from "rxjs";

import { mockDeletion } from "./fixtures/product-delete.ts";
import { enter, open } from "./fixtures/session.ts";

export const prepare = ({ page }: { page: Page }) => mockDeletion(page);

export const rows = (page: Page) =>
  page
    .getByRole("list", { exact: true, name: "Products" })
    .getByRole("listitem");

export const isDeletion = (request: Request) =>
  request.method() === "DELETE" && request.url().endsWith("/products/1");

export const verifyRemoval = async ({ page }: { page: Page }) => {
  const writing = new Subject<void>();
  await mockDeletion(page, firstValueFrom(writing));
  await page.goto("/products?q=lamp&category=lighting&extra=keep");
  await enter(page);
  const row = rows(page).filter({ hasText: "Lamp A" });
  await expect(
    row.getByRole("link", { exact: true, name: "Delete Lamp A" }),
  ).toHaveAttribute(
    "href",
    "/products/1/delete?q=lamp&category=lighting&extra=keep",
  );
  await row.getByRole("link", { exact: true, name: "Edit" }).click();
  await page
    .getByRole("dialog")
    .getByRole("link", { exact: true, name: "Delete Lamp A" })
    .click();
  await expect(page).toHaveURL(
    /\/products\/1\/delete\?q=lamp&category=lighting&extra=keep$/,
  );

  const dialog = page.getByRole("dialog", {
    exact: true,
    name: "Delete Lamp A?",
  });

  const request = page.waitForRequest(isDeletion);
  await dialog.getByRole("button", { exact: true, name: "Delete" }).click();
  await request;
  // The pending answer proves that the write removes the row immediately.
  await expect(
    page
      .locator('[itemtype="https://schema.org/OfferCatalog"] > ul > li')
      .filter({ hasText: "Lamp A" }),
  ).toHaveCount(0);
  await expect(dialog).toBeVisible();
  writing.next();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(
    /\/products\?q=lamp&category=lighting&extra=keep$/,
  );
  await expect(rows(page).filter({ hasText: "Lamp A" })).toHaveCount(0);
};

export const verifyFailure = async ({ page }: { page: Page }) => {
  await mockDeletion(page, Promise.resolve(), true);
  await page.goto("/products");
  await enter(page);
  await rows(page)
    .filter({ hasText: "Lamp A" })
    .getByRole("link", { exact: true, name: "Delete Lamp A" })
    .click();

  const dialog = page.getByRole("dialog", {
    exact: true,
    name: "Delete Lamp A?",
  });

  await dialog.getByRole("button", { exact: true, name: "Delete" }).click();
  await expect(dialog.getByRole("alert")).toContainText("Delete refused.");
  await expect(
    dialog.getByRole("button", { exact: true, name: "Try again" }),
  ).toBeEnabled();
  await dialog.getByRole("button", { exact: true, name: "Try again" }).click();
  await expect(dialog.getByRole("alert")).toContainText("Delete refused.");
  await dialog.getByRole("button", { exact: true, name: "Cancel" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(rows(page).filter({ hasText: "Lamp A" })).toBeVisible();
};

export const verifyPermission = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  await enter(page, "Olivia (moderator)");
  await expect(rows(page).getByRole("link", { name: /^Delete / })).toHaveCount(
    0,
  );
  await rows(page)
    .filter({ hasText: "Lamp A" })
    .getByRole("link", { exact: true, name: "Edit" })
    .click();
  await expect(
    page.getByRole("dialog").getByRole("link", { name: /^Delete / }),
  ).toHaveCount(0);
  await page.goto("/products/1/delete");

  const dialog = page.getByRole("dialog", {
    exact: true,
    name: "Delete Lamp A?",
  });

  await expect(
    dialog.getByRole("button", { exact: true, name: "Delete" }),
  ).toBeDisabled();
  await expect(dialog.getByRole("note")).toContainText(
    "permission you do not have",
  );
};

export const verifyFlag = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  await enter(page);
  await expect(rows(page).getByRole("link", { name: /^Delete / })).toHaveCount(
    12,
  );
  await page
    .getByRole("button", { exact: true, name: "Feature flags" })
    .click();

  const panel = page.getByRole("dialog", {
    exact: true,
    name: "Feature flags",
  });

  await panel
    .getByRole("combobox", { exact: true, name: "Deletions" })
    .selectOption("off");
  await panel.getByRole("button", { exact: true, name: "Close" }).click();
  await expect(rows(page).getByRole("link", { name: /^Delete / })).toHaveCount(
    0,
  );
  await rows(page)
    .filter({ hasText: "Lamp A" })
    .getByRole("link", { exact: true, name: "Edit" })
    .click();
  await expect(
    page.getByRole("dialog").getByRole("link", { name: /^Delete / }),
  ).toHaveCount(0);
  await page
    .getByRole("dialog")
    .getByRole("button", { exact: true, name: "Close" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await open(page);
  await page
    .getByRole("region", { exact: true, name: "Account" })
    .getByRole("button", { exact: true, name: "Sign out" })
    .click();
  await expect(rows(page).getByRole("link", { name: /^Delete / })).toHaveCount(
    0,
  );
  await enter(page, "Olivia (moderator)");
  await expect(rows(page).getByRole("link", { name: /^Delete / })).toHaveCount(
    0,
  );
};

export const verifyGuest = async ({ page }: { page: Page }) => {
  await page.goto("/products/1/delete?q=lamp");
  const requests: Request[] = [];
  page.on("request", requests.push.bind(requests));

  const dialog = page.getByRole("dialog", {
    exact: true,
    name: "Delete Lamp A?",
  });

  await dialog.getByRole("button", { exact: true, name: "Delete" }).click();
  await expect(dialog.getByRole("note")).toContainText("Sign in to delete");
  expect(requests.filter(isDeletion)).toHaveLength(0);
  await expect(page.locator("#account")).toHaveCount(1);
  await expect(
    dialog.getByRole("form", { name: "Sign in to your account" }),
  ).toBeVisible();
  await dialog
    .getByRole("button", { exact: true, name: "Sign in as Emily (admin)" })
    .click();
  await expect(dialog.getByRole("note")).toHaveCount(0);
  await dialog.getByRole("button", { exact: true, name: "Delete" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(requests.filter(isDeletion)).toHaveLength(1);
};

test.beforeEach(prepare);

test(
  "an admin deletes a product and the row disappears before the answer arrives",
  verifyRemoval,
);

test(
  "a failed delete keeps the dialog for retry or cancellation",
  verifyFailure,
);

test(
  "a person without the delete grant sees no link and cannot confirm",
  verifyPermission,
);

test("turning deletions off hides Delete links immediately", verifyFlag);

test("a guest must sign in before confirming deletion", verifyGuest);
