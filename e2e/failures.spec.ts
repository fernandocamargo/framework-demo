import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { mockFaults } from "./fixtures/lab.ts";
import { mockProducts } from "./fixtures/products.ts";
import { mockSession } from "./fixtures/session.ts";

export const open = async (page: Page) => {
  await mockProducts(page);
  await mockSession(page);
  await mockFaults(page);
  await page.goto("/products");
  await expect(page.getByRole("list", { name: "Products" })).toBeVisible();
  await page.getByRole("button", { exact: true, name: "Network lab" }).click();

  return page.getByRole("complementary", { name: "Network lab" });
};

export const install = () => {
  const button = document.createElement("button");
  button.textContent = "Throw from a handler";

  // The browser receives this function without its module bindings.
  function fail() {
    throw new Error("Pipeline handler proof");
  }

  button.addEventListener("click", fail);
  document.body.append(button);
};

export const reject = () => {
  void Promise.reject(new Error("Pipeline promise proof"));
};

export async function verifyRead({ page }: { page: Page }) {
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
  await expect(
    panel.getByRole("list", { name: "The API client's latest requests" }),
  ).toContainText("[read]");
}

export async function verifyHandler({ page }: { page: Page }) {
  const panel = await open(page);
  await page.evaluate(install);
  await page.getByRole("button", { name: "Throw from a handler" }).click();
  await expect(
    panel.getByRole("list", { name: "The API client's latest requests" }),
  ).toContainText("[handler] app: Pipeline handler proof");
}

export async function verifyPromise({ page }: { page: Page }) {
  const panel = await open(page);
  await page.evaluate(reject);
  await expect(
    panel.getByRole("list", { name: "The API client's latest requests" }),
  ).toContainText("[promise] app: Pipeline promise proof");
}

test("a failing read reaches the lab log", verifyRead);

test("a throwing handler reaches the lab log", verifyHandler);

test("an unhandled rejection reaches the lab log", verifyPromise);
