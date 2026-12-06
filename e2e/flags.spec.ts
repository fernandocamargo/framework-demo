import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { mockProducts } from "./fixtures/products.ts";
import { enter, mockSession } from "./fixtures/session.ts";

export const verifyFlags = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  await mockSession(page);
  await page.goto("/products");
  await enter(page, "Avery (user)");

  const rows = page
    .getByRole("list", { name: "Products" })
    .getByRole("listitem");

  await expect(rows).toHaveCount(12);
  await expect(rows.getByRole("button")).toHaveCount(0);
  await page
    .getByRole("button", { exact: true, name: "Feature flags" })
    .click();
  const panel = page.getByRole("dialog", { name: "Feature flags" });

  await expect(
    panel.locator('[itemtype="https://schema.org/PropertyValue"]'),
  ).toHaveCount(4);
  await panel
    .getByRole("combobox", { name: "Stock count in the rows" })
    .selectOption("everyone");
  await expect(panel.getByText("For you: on", { exact: true })).toHaveCount(2);
  await panel.getByRole("button", { exact: true, name: "Close" }).click();
  await expect(
    rows.getByRole("button", { name: "Add one to stock" }),
  ).toHaveCount(12);
  await expect(
    rows.getByRole("button", { name: "Remove one from stock" }),
  ).toHaveCount(12);
};

test(
  "the flags panel enables stock controls immediately for a user",
  verifyFlags,
);
