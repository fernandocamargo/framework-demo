import { expect, test } from "@playwright/test";

import { check } from "./fixtures/microdata.ts";
import { settle } from "./fixtures/navigation.ts";
import { mockOrders } from "./fixtures/orders.ts";
import { mockProducts } from "./fixtures/products.ts";
import { mockReport } from "./fixtures/report.ts";
import { enter } from "./fixtures/session.ts";
import { choose } from "./fixtures/settings.ts";

const routes = [
  { path: "/report", root: 'section[aria-labelledby="report-rates"]' },
  { path: "/stock", root: 'article[aria-labelledby="stock-headline"]' },
  { path: "/products", root: 'li[itemtype="https://schema.org/Product"]' },
  { path: "/orders", root: 'section[aria-labelledby="orders-title"]' },
];

test("Settings swaps each live render skin and restores the default", async ({
  page,
}) => {
  await mockReport(page);
  await mockProducts(page);
  await mockOrders(page);
  await page.setViewportSize({ height: 900, width: 1280 });
  await page.goto("/report");
  await enter(page);

  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  const monolith = page.locator('[data-render-skin="monolith"]');

  for (const { path, root } of routes) {
    await page.goto(path);
    const widget = page.locator(root).first();

    await expect(widget).toBeVisible();
    await expect(monolith).toHaveCount(0);

    await choose(page, "en-US", "monolith");
    await page.keyboard.press("Escape");
    await settle(page);
    await expect(widget).toHaveAttribute("data-render-skin", "monolith");
    await expect(monolith.first()).toBeVisible();
    await check(page);

    if (path === "/report") {
      await expect(
        widget.getByRole("heading", { name: "Latest BTC/USD trades" }),
      ).toBeVisible();
      await expect(
        widget.getByRole("region", { name: "Largest moves" }),
      ).toBeVisible();
      await expect(
        widget.getByRole("table", { name: "USD reference rates" }),
      ).toBeVisible();
      const download = page.waitForEvent("download");
      await widget
        .getByRole("button", { name: "Export current results" })
        .click();
      expect((await download).suggestedFilename()).toBe(
        "report-2026-10-16.csv",
      );

      await widget.getByText("Where currencies are listed").click();
      await expect(widget.locator("details.places")).toHaveAttribute(
        "open",
        "",
      );
    }

    if (path === "/stock") {
      await expect(
        widget.getByRole("list", {
          name: "The products closest to running out",
        }),
      ).toBeVisible();
      const table = widget.getByRole("table", { name: "Stock by category" });
      await expect(table.getByRole("link").first()).toBeVisible();
      await expect(table.getByRole("link").first()).toHaveAttribute(
        "href",
        /\/products/,
      );
    }

    if (path === "/products") {
      const row = monolith.filter({
        has: page.getByRole("link", { exact: true, name: "Lamp A" }),
      });

      const inventory = row.locator('[itemprop="inventoryLevel"]');
      const count = Number(await inventory.getAttribute("value"));
      await row.getByRole("button", { name: "Add one to stock" }).click();
      await expect(inventory).toHaveAttribute("value", String(count + 1));
      await row.getByRole("button", { name: "Remove one from stock" }).click();
      await expect(inventory).toHaveAttribute("value", String(count));

      const list = widget.locator("..");
      await expect(list).toHaveCSS("grid-template-columns", /^\S+ \S+$/);

      for (const width of [390, 320]) {
        await page.setViewportSize({ height: 844, width });
        await expect(list).toHaveCSS("grid-template-columns", /^\S+$/);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
      }

      await page.setViewportSize({ height: 900, width: 1280 });
    }

    await choose(page, "en-US", "default");
    await page.keyboard.press("Escape");
    await expect(monolith).toHaveCount(0);
    await expect(widget).toBeVisible();
  }

  expect(errors).toEqual([]);
});
