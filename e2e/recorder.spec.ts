import { test } from "@playwright/test";

import { settle } from "./fixtures/navigation.ts";
import { mockProducts } from "./fixtures/products.ts";
import { searchProducts } from "./fixtures/recorder.ts";
import { enter, mockSession } from "./fixtures/session.ts";

test("product search replays after capture hints are removed", async ({
  page,
}) => {
  await mockSession(page);
  await mockProducts(page);
  await page.goto("/products");
  await enter(page);
  await settle(page);
  await page.locator("[data-flow-id]").evaluateAll((nodes) => {
    for (const node of nodes) {
      node.removeAttribute("data-flow-id");
    }
  });
  await searchProducts(page, "lamp", "threeLamps");
});
