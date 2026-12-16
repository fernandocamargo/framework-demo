import { expect, test } from "@playwright/test";
import type { Page, Request } from "@playwright/test";

import { mockFaults } from "./fixtures/lab.ts";
import { check } from "./fixtures/microdata.ts";
import { mockOrders } from "./fixtures/orders.ts";
import { mockEditor } from "./fixtures/product-editor.ts";
import { mockProducts } from "./fixtures/products.ts";
import { enter, mockSession, open as openAccount } from "./fixtures/session.ts";

export const open = async (page: Page, account?: string) => {
  await mockProducts(page);
  await mockSession(page);
  await mockFaults(page);
  await page.goto("/products");
  await expect(
    page.getByRole("list", { name: "Products" }).getByRole("listitem"),
  ).toHaveCount(12);

  if (account) await enter(page, account);

  if (account === "Emily (admin)")
    await expect(
      page.getByRole("button", { name: "Add one to stock" }).first(),
    ).toBeVisible();

  await page.getByRole("button", { exact: true, name: "Network lab" }).click();

  return page.getByRole("complementary", { name: "Network lab" });
};

test("the panel opens lazily, counts faults, and retains controls after closing", async ({
  page,
}) => {
  const panel = await open(page);
  await expect(panel).toBeVisible();
  await panel.getByRole("slider", { exact: true, name: "Latency" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    panel.getByRole("slider", { exact: true, name: "Latency" }),
  ).toHaveValue("250");
  await panel
    .getByRole("slider", { exact: true, name: "Requests that fail" })
    .focus();
  await page.keyboard.press("ArrowRight");
  await panel.getByRole("radio", { exact: true, name: "429" }).check();
  await panel.getByRole("switch", { name: "Offline" }).check();
  await panel.getByRole("radio", { exact: true, name: "5 min" }).check();

  const launcher = page.getByRole("button", {
    exact: true,
    name: "Network lab, 4 faults on",
  });

  await expect(launcher.locator("data")).toHaveText("4");
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  await expect(panel).toHaveCount(0);
  await launcher.click();
  await expect(
    panel.getByRole("radio", { exact: true, name: "5 min" }),
  ).toBeChecked();
  await expect(panel.getByRole("switch", { name: "Offline" })).toBeChecked();
});

test("a forced read fails, records retries, and recovers after normal responses return", async ({
  page,
}) => {
  const panel = await open(page);
  await panel.getByRole("radio", { exact: true, name: "500" }).check();
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  await page.getByRole("searchbox", { name: "Search products" }).fill("lamp");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(
    page.getByRole("alert").getByRole("button", { name: "Try again" }),
  ).toBeVisible();

  await page
    .getByRole("button", { exact: true, name: "Network lab, 1 fault on" })
    .click();

  const requests = panel.getByRole("list", {
    name: "The API client's latest requests",
  });

  await expect(requests).toContainText("/http/500");
  await expect(requests).toContainText("retry");
  expect(await requests.getByRole("listitem").count()).toBeLessThanOrEqual(40);
  await panel.getByRole("radio", { name: "As it should" }).check();
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("list", { name: "Products" })).toBeVisible();
});

test("a delayed refused stock write rolls its optimistic count back", async ({
  page,
}) => {
  const panel = await open(page, "Emily (admin)");
  await panel.getByRole("slider", { exact: true, name: "Latency" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await panel.getByRole("radio", { exact: true, name: "500" }).check();
  await panel.getByRole("button", { name: "Close the network lab" }).click();

  const row = page
    .getByRole("list", { name: "Products" })
    .getByRole("listitem")
    .first();

  const count = row.locator('[itemprop="inventoryLevel"]');
  const before = Number(await count.getAttribute("value"));
  await row.getByRole("button", { name: "Add one to stock" }).click();
  await expect(count).toHaveAttribute("value", String(before + 1), {
    timeout: 900,
  });
  await expect(count).toHaveAttribute("value", String(before));
  await expect(page.getByRole("region", { name: "Errors" })).toContainText(
    "The stock count was not saved. Try again.",
  );
});

test("the flags tab shares the existing provider and list", async ({
  page,
}) => {
  const panel = await open(page, "Avery (user)");
  await panel.getByRole("tab", { exact: true, name: "Flags" }).click();
  const flags = panel.getByRole("region", { name: "Feature flags" });
  await flags
    .getByRole("combobox", { name: "Stock count in the rows" })
    .selectOption("everyone");
  await expect(flags.getByText("For you: on", { exact: true })).toHaveCount(2);
  await expect(
    page.getByRole("button", { name: "Add one to stock" }),
  ).toHaveCount(12);
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  await page
    .getByRole("button", { exact: true, name: "Feature flags" })
    .click();
  await expect(
    page
      .getByRole("dialog", { name: "Feature flags" })
      .getByRole("combobox", { name: "Stock count in the rows" }),
  ).toHaveValue("everyone");
});

test("forget local changes reads the source again", async ({ page }) => {
  const panel = await open(page);
  const requested = page.waitForRequest(/\/api\/products\?/);
  await panel.getByRole("button", { name: "Forget local changes" }).click();
  await requested;
  await expect(
    page.getByRole("list", { name: "Products" }).getByRole("listitem"),
  ).toHaveCount(12);
});

test("the selected token lifetime reaches the next cookie sign-in", async ({
  page,
}) => {
  const panel = await open(page);
  await panel.getByRole("radio", { exact: true, name: "30 min" }).check();
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  const signingIn = page.waitForRequest("**/api/auth/login");
  await enter(page);
  expect((await signingIn).postDataJSON()).toMatchObject({ expiresInMins: 30 });
});

test("the lab remains usable above delayed product and order dialogs", async ({
  page,
}) => {
  await mockOrders(page);
  const panel = await open(page, "Emily (admin)");
  await panel.getByRole("slider", { exact: true, name: "Latency" }).focus();
  await page.keyboard.press("End");
  await page.getByRole("link", { exact: true, name: "Lamp A" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.locator('article[aria-busy="true"]')).toBeVisible();
  await panel.getByRole("tab", { exact: true, name: "Flags" }).click();
  await expect(
    panel.getByRole("region", { name: "Feature flags" }),
  ).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Lamp A" })).toBeVisible();
  await expect(dialog.locator('article[aria-busy="true"]')).toHaveCount(0);
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  await dialog.getByRole("button", { exact: true, name: "Close" }).click();
  await page.getByRole("link", { exact: true, name: "Orders" }).click();
  await expect(
    page.getByRole("link", { exact: true, name: "Order 12" }),
  ).toBeVisible({
    timeout: 15_000,
  });
  await page
    .getByRole("button", { exact: true, name: "Network lab, 1 fault on" })
    .click();
  await page.getByRole("link", { exact: true, name: "Order 12" }).click();
  const order = page.getByRole("dialog");
  await expect(order.locator('[aria-busy="true"]')).toBeVisible();
  await panel.getByRole("tab", { exact: true, name: "Flags" }).click();
  await expect(
    panel.getByRole("region", { name: "Feature flags" }),
  ).toBeVisible();
  await expect(
    page.getByRole("dialog", { exact: true, name: "Order 12" }),
  ).toBeVisible({ timeout: 15_000 });
  await expect(order.locator('[aria-busy="true"]')).toHaveCount(0);
});

test("the lab and both tabs use valid application and action microdata", async ({
  page,
}) => {
  const panel = await open(page);
  await expect(panel).toHaveAttribute(
    "itemtype",
    "https://schema.org/SoftwareApplication",
  );
  await check(page);
  await panel.getByRole("tab", { exact: true, name: "Flags" }).click();
  await expect(
    panel.getByRole("region", { name: "Feature flags" }),
  ).toBeVisible();
  await check(page);
});

test("an expired access token refreshes once through the browser's cookies", async ({
  page,
}) => {
  const panel = await open(page, "Emily (admin)");
  await panel.getByRole("button", { name: "Expire the access token" }).click();
  await expect(
    panel.getByRole("button", { name: "Expire the access token" }),
  ).not.toHaveAttribute("aria-busy", "true");
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  const refreshed = page.waitForRequest("**/api/auth/refresh");

  const row = page
    .getByRole("list", { name: "Products" })
    .getByRole("listitem")
    .first();

  const count = row.locator('[itemprop="inventoryLevel"]');
  const before = Number(await count.getAttribute("value"));
  await row.getByRole("button", { name: "Add one to stock" }).click();
  await refreshed;
  await expect(count).toHaveAttribute("value", String(before + 1));
  await page.getByRole("button", { exact: true, name: "Network lab" }).click();
  await expect(
    panel.getByRole("list", { name: "The API client's latest requests" }),
  ).toContainText("refreshing the access token");
  const cookies = await page.context().cookies();
  expect(cookies.some((cookie) => cookie.name === "demoRenewed")).toBe(true);
});

test("revoking the cookie session removes the current person's grants", async ({
  page,
}) => {
  const panel = await open(page, "Emily (admin)");
  await panel.getByRole("button", { name: "Expire the access token" }).click();
  await expect(
    panel.getByRole("button", { name: "Expire the access token" }),
  ).not.toHaveAttribute("aria-busy", "true");
  await panel.getByRole("button", { name: "Revoke the refresh token" }).click();
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  await openAccount(page);
  await expect(
    page
      .getByRole("region", { name: "Account" })
      .getByRole("button", { name: "Sign in as Emily (admin)" }),
  ).toBeVisible();
  const cookies = await page.context().cookies();
  expect(cookies.some((cookie) => cookie.name === "demoAccount")).toBe(false);
});

export const verifyConflict = async (page: Page, keepMine: boolean) => {
  const panel = await open(page, "Emily (admin)");
  await mockEditor(page);
  await expect(
    panel.getByRole("button", { name: "Sell out the product being edited" }),
  ).toBeDisabled();

  const row = page
    .getByRole("list", { exact: true, name: "Products" })
    .getByRole("listitem")
    .filter({ hasText: "Lamp B" });

  const edit = row.getByRole("link", { exact: true, name: "Edit" });

  await edit.focus();
  await edit.press("Enter");

  const editor = page.getByRole("dialog", {
    exact: true,
    name: "Edit product",
  });

  const title = editor.getByRole("textbox", { exact: true, name: "Title" });
  const stock = editor.getByRole("spinbutton", { exact: true, name: "Stock" });
  await expect(title).toHaveValue("Lamp B");
  const originalStock = await stock.inputValue();
  expect(Number(originalStock)).toBeGreaterThan(0);
  await title.fill("My lamp");
  const requests: Request[] = [];
  page.on("request", requests.push.bind(requests));
  await expect(
    panel.getByRole("button", { name: "Sell out the product being edited" }),
  ).toBeEnabled();
  await panel
    .getByRole("button", { name: "Sell out the product being edited" })
    .click();
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  await expect(stock).toHaveValue(originalStock);
  await expect(row.locator('[itemprop="inventoryLevel"]')).toHaveAttribute(
    "value",
    "0",
  );
  await editor
    .getByRole("button", { exact: true, name: "Save product" })
    .click();
  const conflict = editor.getByRole("alertdialog");
  await expect(conflict).toContainText(
    "Somebody else changed this product while you were editing it. Your changes are still here.",
  );
  expect(requests.filter(isProductRequest)).toHaveLength(0);
  await expect(title).toHaveValue("My lamp");

  if (keepMine) {
    const saving = page.waitForRequest(isUpdate);
    await conflict.getByRole("button", { name: "Save mine anyway" }).click();
    expect((await saving).postDataJSON()).toMatchObject({
      stock: Number(originalStock),
      title: "My lamp",
    });
    await expect(editor).toHaveCount(0);
    await expect(
      page.getByRole("list", { exact: true, name: "Products" }),
    ).toContainText("My lamp");
  } else {
    await conflict
      .getByRole("button", { name: "Discard mine and reload" })
      .click();
    await expect(conflict).toHaveCount(0);
    await expect(title).toHaveValue("Lamp B");
    await expect(stock).toHaveValue("0");
    expect(requests.filter(isProductRequest)).toHaveLength(0);
    await editor.getByRole("button", { exact: true, name: "Close" }).click();
    await expect(editor).toHaveCount(0);
    await expect(page.getByRole("alertdialog")).toHaveCount(0);
  }

  await page.getByRole("button", { exact: true, name: "Network lab" }).click();
  await expect(
    panel.getByRole("button", { name: "Sell out the product being edited" }),
  ).toBeDisabled();
};

export const isProductRequest = (request: Request) =>
  request.url().includes("/api/products");

export const isUpdate = (request: Request) =>
  request.method() === "PATCH" && request.url().endsWith("/products/2");

test("sell out during editing offers a reload that discards the draft without a request", async ({
  page,
}) => verifyConflict(page, false));

test("sell out during editing offers a forced save of the person's values", async ({
  page,
}) => verifyConflict(page, true));

test("render cycles stays dormant until toggled on, then counts only committing folders", async ({
  page,
}) => {
  const panel = await open(page);
  await panel.getByRole("tab", { exact: true, name: "Renders" }).click();

  const region = panel.getByRole("region", { name: "Render cycles" });

  const toggle = region.getByRole("switch", {
    name: "Highlight render cycles",
  });

  await expect(toggle).not.toBeChecked();
  await expect(page.locator("[data-framework-render-overlay]")).toHaveCount(0);

  await toggle.click();
  await expect(toggle).toBeChecked();

  const search = page.getByRole("searchbox");
  await search.fill("Lamp");
  await search.press("Enter");

  const list = region.getByRole("list", {
    name: "Component folders committed in this session",
  });

  await expect(list).toContainText("products");
  await expect(
    list.locator('code[title="components/app/components/session"]'),
  ).toHaveCount(0);
  await expect(
    list.locator('code[title="components/app/components/palette"]'),
  ).toHaveCount(0);
  await expect(list.locator('code[title="components/root"]')).toHaveCount(0);
  await expect(page.locator("[data-framework-render-overlay]")).toHaveCount(1);

  await region.getByRole("button", { exact: true, name: "Reset" }).click();
  await expect(region).toContainText("0 commits");

  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await expect(page.locator("[data-framework-render-overlay]")).toHaveCount(0);
});

test("Escape closes the network lab only after any open dialog", async ({
  page,
}) => {
  const panel = await open(page);
  await expect(panel).toBeVisible();

  await page.getByRole("link", { exact: true, name: "Lamp A" }).click();
  const dialog = page.getByRole("dialog", { name: "Lamp A" });
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(panel).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
});
