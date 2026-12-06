import type { Page, Route } from "@playwright/test";

import { categories, inventory } from "../../src/clients/dummyjson/fixtures.ts";
import { API_URL as BASE_URL, mockSession } from "./session.ts";

export const serveInventory = (route: Route) =>
  route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: inventory,
  });

export const serveCategories = (route: Route) =>
  route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: categories,
  });

export const mockStock = async (page: Page) => {
  await mockSession(page);
  await page.route(`${BASE_URL}/products?*`, serveInventory);
  await page.route(`${BASE_URL}/products/categories`, serveCategories);
};

export const saveSettings = () => {
  localStorage.setItem(
    "persist:stockroom-session",
    JSON.stringify({
      _persist: JSON.stringify({ rehydrated: true, version: 1 }),
      "settings/i18n/locale": JSON.stringify("pt-BR"),
      "settings/style/skin": JSON.stringify("dark"),
    }),
  );
};
