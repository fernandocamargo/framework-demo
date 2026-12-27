// @tiat-journey: catalogue-review
// @tiat-recorded-build: 703227f4-f795-4cb8-a948-6b78c1e6e24d
// @tiat-targets: ["components/app/routes/products/routes/bulk-price:submit"]
// @tiat-lists: ["components/app/routes/products:items"]
// @tiat-routes: ["/products"]
import { expect, test } from "@playwright/test";

import { mockProducts } from "./fixtures/products.ts";
import { enter, mockSession } from "./fixtures/session.ts";

test("Filter the catalogue and review a bulk price change", async ({
  page,
}) => {
  await mockSession(page);
  await mockProducts(page);
  await page.goto("/products");
  await enter(page);
  await page.goto("/products");
  // Post-it [why-i-did-this]: Find the lighting products before reviewing a price change.
  await page.getByRole("searchbox", { name: "Search products" }).fill("lamp");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page.getByRole("status", { name: "" })).toHaveText(
    "3 products matching “lamp”",
  );
  // Post-it [must-work-like-this]: The first matching product stays visible in the filtered list. — add assertion
  await page
    .getByRole("listitem", { name: "" })
    .first()
    .getByRole("heading", { name: "Lamp A" })
    .or(
      page
        .getByRole("listitem", { name: "" })
        .first()
        .and(page.getByRole("heading", { name: "Lamp A" })),
    )
    .waitFor();
  await expect(
    page
      .getByRole("listitem", { name: "" })
      .first()
      .getByRole("heading", { name: "Lamp A" })
      .or(
        page
          .getByRole("listitem", { name: "" })
          .first()
          .and(page.getByRole("heading", { name: "Lamp A" })),
      ),
  ).toBeVisible();
  await page.getByRole("link", { name: "Bulk price change" }).click();
  await page.getByRole("button", { name: "Next: the rule" }).click();
  await page.getByRole("form", { name: "Bulk price change" }).waitFor();
  await expect(
    page.getByRole("form", { name: "Bulk price change" }),
  ).toBeVisible();
});
