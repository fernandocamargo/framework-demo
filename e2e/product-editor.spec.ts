import { expect, test } from "@playwright/test";
import type { Page, Request } from "@playwright/test";
import { firstValueFrom, Subject } from "rxjs";

import { pressPrimary } from "./fixtures/keyboard.ts";
import { mockEditor } from "./fixtures/product-editor.ts";
import { enter } from "./fixtures/session.ts";

export const prepare = ({ page }: { page: Page }) => mockEditor(page);

export const rows = (page: Page) =>
  page
    .getByRole("list", { exact: true, name: "Products" })
    .getByRole("listitem");

export const isUpdate = (request: Request) =>
  request.method() === "PATCH" && request.url().endsWith("/products/1");

export const isCreate = (request: Request) =>
  request.method() === "POST" && request.url().endsWith("/products/add");

export const checkEditing = async ({ page }: { page: Page }) => {
  const writing = new Subject<void>();
  await mockEditor(page, firstValueFrom(writing));
  await page.goto("/products?q=lamp&category=lighting&extra=keep");
  await enter(page);
  const row = rows(page).filter({ hasText: "Lamp A" });
  await row.getByRole("link", { exact: true, name: "Edit" }).click();
  await expect(page).toHaveURL(
    /\/products\/1\/edit\?q=lamp&category=lighting&extra=keep$/,
  );
  await expect(page.getByRole("dialog")).toHaveCount(1);

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  await expect(
    editor.getByRole("textbox", { exact: true, name: "Title" }),
  ).toHaveValue("Lamp A");
  await editor
    .getByRole("textbox", { exact: true, name: "Title" })
    .fill("Lamp revised");
  await editor
    .getByRole("spinbutton", { exact: true, name: "Price" })
    .fill("44.50");
  const updates: Request[] = [];
  page.on("request", (req) => {
    if (isUpdate(req)) updates.push(req);
  });

  const save = editor.getByRole("button", {
    exact: true,
    name: "Save product",
  });

  const request = page.waitForRequest(isUpdate);
  await save.focus();
  await page.keyboard.press("Enter");
  expect((await request).postDataJSON()).toMatchObject({
    price: 44.5,
    title: "Lamp revised",
  });
  await expect(save).toHaveAttribute("data-pending", "true");
  await expect(save).toBeFocused();
  await page.keyboard.press("Enter");
  expect(updates).toHaveLength(1);
  // The pending request proves that the write updates the row before its answer arrives.
  await expect(
    page
      .locator('[itemtype="https://schema.org/OfferCatalog"] > ul > li')
      .filter({ hasText: "Lamp revised" }),
  ).toContainText("$44.50");
  writing.next();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(
    /\/products\?q=lamp&category=lighting&extra=keep$/,
  );
  await expect(rows(page).filter({ hasText: "Lamp revised" })).toContainText(
    "$44.50",
  );
};

export const checkValidation = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  await enter(page);
  await rows(page)
    .filter({ hasText: "Lamp A" })
    .getByRole("link", { exact: true, name: "Edit" })
    .click();
  const requests: Request[] = [];
  page.on("request", requests.push.bind(requests));

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  await editor.getByRole("textbox", { exact: true, name: "Title" }).fill("");
  await editor
    .getByRole("button", { exact: true, name: "Save product" })
    .click();
  await expect(
    editor.getByText("Enter a title.", { exact: true }),
  ).toBeVisible();
  await expect(
    editor.getByRole("textbox", { exact: true, name: "Title" }),
  ).toBeFocused();
  await expect(
    editor.getByRole("textbox", { exact: true, name: "Title" }),
  ).toHaveAccessibleDescription("Enter a title.");
  await expect(editor.getByRole("alert")).toHaveCount(0);
  expect(requests.filter(isUpdate)).toHaveLength(0);
};

export const checkDiscard = async ({ page }: { page: Page }) => {
  await page.goto("/products/1/edit?q=lamp");

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  await editor
    .getByRole("textbox", { exact: true, name: "Title" })
    .fill("Unsaved lamp");
  await editor.getByRole("button", { exact: true, name: "Close" }).click();

  const question = page.getByRole("alertdialog", {
    name: "Discard unsaved changes?",
  });

  await expect(question).toBeVisible();
  await question.getByRole("button", { name: "Keep editing" }).click();
  await expect(
    editor.getByRole("textbox", { exact: true, name: "Title" }),
  ).toHaveValue("Unsaved lamp");
  await editor
    .getByRole("button", { exact: true, name: "Close" })
    .evaluate((button) => button.remove());
  await editor.getByRole("textbox", { exact: true, name: "Title" }).focus();
  await page.keyboard.press("Escape");
  await expect(question).toBeVisible();
  await question.getByRole("button", { name: "Discard changes" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page).toHaveURL(/\/products\?q=lamp$/);
};

export const checkNavigationGuard = async (
  page: Page,
  destination: "back" | "link",
) => {
  await page.goto("/products?q=lamp");
  await rows(page)
    .filter({ hasText: "Lamp A" })
    .getByRole("link", { exact: true, name: "Edit" })
    .click();

  const title = page
    .getByRole("dialog", { name: "Edit product" })
    .getByRole("textbox", { name: "Title" });

  await title.fill("Unsaved lamp");

  const question = page.getByRole("alertdialog", {
    name: "Discard unsaved changes?",
  });

  const navigate = async () => {
    if (destination === "back") await page.evaluate(() => history.back());
    else
      await page
        .locator('a[href="/stock"]')
        .evaluate((link: HTMLElement) => link.click());
  };

  await navigate();
  await expect(question).toBeVisible();
  await question.getByRole("button", { name: "Keep editing" }).click();
  await expect(question).toHaveCount(0);
  await expect(page).toHaveURL(/\/products\/1\/edit/);
  await expect(title).toHaveValue("Unsaved lamp");

  await navigate();
  await expect(question).toBeVisible();
  await question.getByRole("button", { name: "Discard changes" }).click();
  await expect(page).toHaveURL(
    destination === "back" ? /\/products\?q=lamp$/ : /\/stock$/,
  );
  await expect(question).toHaveCount(0);
};

for (const destination of ["back", "link"] as const)
  test(`unsaved changes block ${destination} until the draft is discarded`, async ({
    page,
  }) => checkNavigationGuard(page, destination));

export const checkCreating = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  await enter(page);
  await page.getByRole("link", { exact: true, name: "New product" }).click();
  await expect(page).toHaveURL(/\/products\/new$/);
  const editor = page.getByRole("dialog", { exact: true, name: "New product" });
  await expect(page.getByRole("dialog")).toHaveCount(1);
  await editor
    .getByRole("textbox", { exact: true, name: "Title" })
    .fill("A new lamp");
  await editor
    .getByRole("textbox", { exact: true, name: "Description" })
    .fill("A new reading light.");
  await editor
    .getByRole("combobox", { exact: true, name: "Category" })
    .selectOption("lighting");
  await editor
    .getByRole("textbox", { exact: true, name: "Brand" })
    .fill("North");
  await editor
    .getByRole("spinbutton", { exact: true, name: "Price" })
    .fill("55");
  await editor
    .getByRole("spinbutton", { exact: true, name: "Stock" })
    .fill("3");
  const request = page.waitForRequest(isCreate);
  await editor
    .getByRole("button", { exact: true, name: "Save product" })
    .click();
  expect((await request).postDataJSON()).toMatchObject({
    category: "lighting",
    price: 55,
    stock: 3,
    title: "A new lamp",
  });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(rows(page).filter({ hasText: "A new lamp" })).toBeVisible();
};

export const checkReadOnly = async ({ page }: { page: Page }) => {
  await page.goto("/products");
  await enter(page, "Avery (user)");
  await expect(
    rows(page).getByRole("link", { exact: true, name: "Edit" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { exact: true, name: "New product" }),
  ).toHaveCount(0);
  await page.goto("/products/1/edit");

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  await expect(
    editor.getByRole("textbox", { exact: true, name: "Title" }),
  ).toHaveValue("Lamp A");
  await expect(
    editor.getByRole("textbox", { exact: true, name: "Title" }),
  ).toBeDisabled();
  await expect(
    editor.getByRole("button", { exact: true, name: "Save product" }),
  ).toHaveCount(0);
  await expect(editor.getByRole("note")).toContainText(
    "You do not have permission",
  );
  const updates: Request[] = [];
  page.on("request", (req) => {
    if (isUpdate(req)) updates.push(req);
  });
  await pressPrimary(page, "s");
  expect(updates).toHaveLength(0);
  await page.goto("/products/new");
  await expect(
    page
      .getByRole("dialog")
      .getByRole("button", { exact: true, name: "Save product" }),
  ).toHaveCount(0);
};

export const checkFocus = async ({ page }: { page: Page }) => {
  const writing = new Subject<void>();
  await mockEditor(page, firstValueFrom(writing));
  await page.goto("/products?q=lamp");
  await enter(page);
  const row = rows(page).filter({ hasText: "Lamp A" });

  const add = row.getByRole("button", {
    exact: true,
    name: "Add one to stock",
  });

  await add.focus();
  await page.keyboard.press("Enter");
  await expect(add).toHaveAttribute("aria-busy", "true");
  await expect(add).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(row.locator('[itemprop="inventoryLevel"]')).toHaveAttribute(
    "value",
    "1",
  );
  writing.next();
  await expect(add).toHaveAttribute("aria-busy", "false");
  await expect(add).toBeFocused();
};

export const checkFailure = async ({ page }: { page: Page }) => {
  await mockEditor(page, Promise.resolve(), true);
  await page.goto("/products/1/edit");

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  await editor
    .getByRole("textbox", { exact: true, name: "Title" })
    .fill("My unsaved lamp");
  await editor
    .getByRole("button", { exact: true, name: "Save product" })
    .click();
  await expect(editor.getByRole("alert")).toContainText("Save refused.");
  await expect(
    page.getByRole("region", { name: "Errors" }).getByRole("alert"),
  ).toHaveCount(0);
  await expect(
    editor.getByRole("textbox", { exact: true, name: "Title" }),
  ).toHaveValue("My unsaved lamp");
  await expect(
    editor.getByRole("button", { exact: true, name: "Save product" }),
  ).toBeEnabled();
};

test.beforeEach(prepare);

test(
  "an admin edits a product and sees the row change before the request completes",
  checkEditing,
);

test("an empty title shows a problem and sends no update", checkValidation);

test("unsaved changes require confirmation for Close and Escape", checkDiscard);

test("an admin creates a product", checkCreating);

test(
  "a person without permission sees no edit links and receives a read-only editor",
  checkReadOnly,
);

test(
  "the stock add button retains keyboard focus during its write",
  checkFocus,
);

test("a failed save retains the person's changes", checkFailure);

export const observeDialog = () => {
  const root = document.querySelector<HTMLElement>(
    '[class~="components/root"]',
  );

  if (!root) throw new Error("Missing themed root.");

  const isElement = (node: Node): node is Element =>
    node.nodeType === Node.ELEMENT_NODE;

  performance.clearMarks("product-dialog-mount");

  const observer = new MutationObserver((records) => {
    for (const record of records)
      for (const node of Array.from(record.addedNodes))
        if (isElement(node) && node.querySelector('[role="dialog"]'))
          performance.mark("product-dialog-mount");
  });

  observer.observe(root, { childList: true });
};

export const countDialogs = () =>
  performance.getEntriesByName("product-dialog-mount").length;

export const checkShell = async ({ page }: { page: Page }) => {
  await page.goto("/products?q=lamp");
  const row = rows(page).filter({ hasText: "Lamp A" });
  await expect(row).toBeVisible();
  await page.evaluate(observeDialog);
  await row.getByRole("link", { exact: true, name: "Edit" }).click();

  const dialog = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  await expect(
    dialog.getByRole("textbox", { exact: true, name: "Title" }),
  ).toHaveValue("Lamp A");
  expect(await page.evaluate(countDialogs)).toBe(1);
  await dialog.evaluate((element) =>
    element.setAttribute("data-instance", "retained"),
  );
  await row
    .locator('a[href^="/products/1?"]')
    .evaluate((element: HTMLAnchorElement) => element.click());
  await expect(
    page
      .getByRole("dialog")
      .getByRole("heading", { exact: true, name: "Lamp A" }),
  ).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveAttribute(
    "data-instance",
    "retained",
  );
  await row
    .getByRole("link", { exact: true, includeHidden: true, name: "Edit" })
    .evaluate((element: HTMLAnchorElement) => element.click());
  await expect(
    dialog.getByRole("textbox", { exact: true, name: "Title" }),
  ).toHaveValue("Lamp A");
  await expect(dialog).toHaveAttribute("data-instance", "retained");
  await dialog
    .getByRole("link", { exact: true, name: "Delete Lamp A" })
    .click();
  const deletion = page.getByRole("dialog", { name: "Delete Lamp A?" });

  await expect(deletion).toBeVisible();
  await expect(deletion).toHaveAttribute("data-instance", "retained");
  await row
    .locator('a[href^="/products/1?"]')
    .evaluate((element: HTMLAnchorElement) => element.click());
  await expect(
    page.getByRole("dialog", { exact: true, name: "Lamp A" }),
  ).toHaveAttribute("data-instance", "retained");
  expect(await page.evaluate(countDialogs)).toBe(1);
};

export const isProductRead = (request: Request) =>
  request.method() === "GET" &&
  new URL(request.url()).pathname.startsWith("/api/products");

export const readPath = (request: Request) =>
  isProductRead(request) ? [new URL(request.url()).pathname] : [];

export const checkReads = async ({ page }: { page: Page }) => {
  await page.goto("/products/1/edit");

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  await expect(
    editor.getByRole("combobox", { exact: true, name: "Category" }),
  ).toHaveValue("lighting");
  const requests: Request[] = [];
  page.on("request", requests.push.bind(requests));
  await editor
    .getByRole("textbox", { exact: true, name: "Title" })
    .fill("Changed lamp");
  await editor
    .getByRole("button", { exact: true, name: "Save product" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(requests.filter(isUpdate)).toHaveLength(1);
  expect(requests.flatMap(readPath).sort()).toEqual([
    "/api/products",
    "/api/products/1",
  ]);
};

test("one dialog mount survives editor and detail navigation", checkShell);

test("one PATCH reads search and detail without categories", checkReads);

export const problems = [
  { message: "Enter a title.", name: "Title", role: "textbox", value: "  " },
  {
    message: "Choose a category.",
    name: "Category",
    role: "combobox",
    value: "",
  },
  { message: "Enter a price.", name: "Price", role: "spinbutton", value: "" },
  {
    message: "Use digits for the price, for example 19.99.",
    name: "Price",
    role: "spinbutton",
    value: "e",
  },
  {
    message: "Enter a price above zero.",
    name: "Price",
    role: "spinbutton",
    value: "0",
  },
  {
    message: "Enter a stock count.",
    name: "Stock",
    role: "spinbutton",
    value: "",
  },
  {
    message: "Use digits for the stock count, for example 12.",
    name: "Stock",
    role: "spinbutton",
    value: "e",
  },
  {
    message: "Enter a stock count of zero or more.",
    name: "Stock",
    role: "spinbutton",
    value: "-1",
  },
  {
    message: "Enter a whole stock count, for example 12.",
    name: "Stock",
    role: "spinbutton",
    value: "1.5",
  },
] as const;

test("Mod+S saves an edited product from the keyboard", async ({ page }) => {
  await page.goto("/products?q=lamp");
  await enter(page);
  await rows(page)
    .filter({ hasText: "Lamp A" })
    .getByRole("link", { exact: true, name: "Edit" })
    .click();

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  await editor
    .getByRole("textbox", { exact: true, name: "Title" })
    .fill("Lamp via shortcut");
  await page.evaluate("window.__framework.idle()");
  const request = page.waitForRequest(isUpdate);
  await pressPrimary(page, "s");
  expect((await request).postDataJSON()).toMatchObject({
    title: "Lamp via shortcut",
  });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    rows(page).filter({ hasText: "Lamp via shortcut" }),
  ).toBeVisible();
});

for (const problem of problems)
  test(`${problem.name}: ${problem.message}`, async ({ page }) => {
    await page.goto("/products/1/edit");

    const editor = page.getByRole("dialog", {
      exact: true,
      name: "Edit product",
    });

    const input = editor.getByRole(problem.role, {
      exact: true,
      name: problem.name,
    });

    await expect(input).toHaveAttribute("aria-invalid", "false");

    if (problem.role === "combobox") await input.selectOption(problem.value);
    else {
      await input.fill(problem.value === "e" ? "" : problem.value);

      if (problem.value === "e") await input.pressSequentially("e");
    }

    await expect(
      editor.getByText(problem.message, { exact: true }),
    ).toHaveCount(0);
    await input.press("Tab");
    const message = editor.getByText(problem.message, { exact: true });
    await expect(message).toBeVisible();
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveAccessibleDescription(problem.message);
    await expect(input).toHaveAttribute(
      "aria-errormessage",
      (await message.getAttribute("id")) ?? "",
    );
    await expect(editor.getByRole("alert")).toHaveCount(0);

    if (problem.role === "combobox") await input.selectOption("lighting");
    else await input.fill(problem.name === "Title" ? "Repaired title" : "12");
    await expect(input).toHaveAttribute("aria-invalid", "false");
    await expect(message).toHaveCount(0);
  });
