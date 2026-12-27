import { expect, test } from "./fixture.ts";

const productPath = "/api/products/1";

test.use({ seed: 20_261_215 });

test("paired bulk price write commits or rolls back on a 500", async ({
  invariants,
  page,
  sim,
}) => {
  for (const fault of [false, true]) {
    sim.reset();
    await page.context().clearCookies();
    await page
      .context()
      .addCookies([
        { name: "demoAccount", url: `${sim.baseURL}/api`, value: "emilys" },
      ]);

    if (fault)
      sim.on(
        { method: "PATCH", path: productPath },
        { kind: "status", status: 500 },
      );

    await page.goto(`${sim.baseURL}/products/bulk-price?q=lamp`);

    const dialog = page.getByRole("dialog", {
      exact: true,
      name: "Bulk price change",
    });

    const lamp = page
      .locator('[itemtype="https://schema.org/OfferCatalog"] > ul > li')
      .filter({ hasText: "Lamp A" });

    await expect(lamp).toContainText("$30.00");
    await dialog
      .getByRole("combobox", { name: "Category" })
      .selectOption("lighting");
    await dialog
      .getByRole("checkbox", { exact: true, name: "Lamp B" })
      .uncheck();
    await dialog
      .getByRole("checkbox", { exact: true, name: "Lamp C" })
      .uncheck();
    await dialog
      .getByRole("button", { exact: true, name: "Next: the rule" })
      .click();
    await dialog
      .getByRole("combobox", { name: "Direction" })
      .selectOption("increase");
    await dialog.getByRole("spinbutton", { name: "By" }).fill("5");
    await dialog
      .getByRole("button", { exact: true, name: "Next: preview" })
      .click();
    await dialog
      .getByRole("button", { exact: true, name: "Apply to 1" })
      .click();
    await expect(dialog.getByRole("status")).toHaveText(
      fault ? "0 prices changed, 1 failed." : "1 price changed.",
    );
    await expect(dialog.getByRole("alert")).toHaveCount(fault ? 1 : 0);
    await expect(lamp).toContainText(fault ? "$30.00" : "$31.50");
    await invariants.assertQuiescent({ role: "admin" });
    expect(
      sim
        .tape()
        .filter((entry) =>
          ["DELETE", "PATCH", "POST", "PUT"].includes(entry.method),
        )
        .map(({ method, outcome, path }) => ({ method, outcome, path })),
    ).toEqual([
      {
        method: "PATCH",
        outcome: fault ? "status:500" : "updated",
        path: productPath,
      },
    ]);
    const response = await page.request.get(`${sim.baseURL}${productPath}`);
    expect((await response.json()).price).toBe(fault ? 30 : 31.5);
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await page.goto("about:blank");
  }
});

test("paired product deletion commits or preserves the product on a 500", async ({
  invariants,
  page,
  sim,
}) => {
  for (const fault of [false, true]) {
    sim.reset();
    await page.context().clearCookies();
    await page
      .context()
      .addCookies([
        { name: "demoAccount", url: `${sim.baseURL}/api`, value: "emilys" },
      ]);

    if (fault)
      sim.on(
        { method: "DELETE", path: productPath },
        { kind: "status", status: 500 },
      );

    await page.goto(`${sim.baseURL}/products/1/delete?q=lamp`);

    const dialog = page.getByRole("dialog", {
      exact: true,
      name: "Delete Lamp A?",
    });

    const lamp = page
      .locator('[itemtype="https://schema.org/OfferCatalog"] > ul > li')
      .filter({ hasText: "Lamp A" });

    await expect(lamp).toBeVisible();
    await dialog.getByRole("button", { exact: true, name: "Delete" }).click();

    if (fault) {
      await expect(dialog.getByRole("alert")).toContainText(
        "It was not deleted",
      );
      await expect(lamp).toBeVisible();
    } else {
      await expect(dialog).toHaveCount(0);
      await expect(lamp).toHaveCount(0);
    }

    await invariants.assertQuiescent({ role: "admin" });
    expect(
      sim
        .tape()
        .filter((entry) =>
          ["DELETE", "PATCH", "POST", "PUT"].includes(entry.method),
        )
        .map(({ method, outcome, path }) => ({ method, outcome, path })),
    ).toEqual([
      {
        method: "DELETE",
        outcome: fault ? "status:500" : "deleted",
        path: productPath,
      },
    ]);
    const response = await page.request.get(`${sim.baseURL}${productPath}`);
    expect(response.status()).toBe(fault ? 200 : 404);

    if (fault) expect((await response.json()).title).toBe("Lamp A");
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await page.goto("about:blank");
  }
});
