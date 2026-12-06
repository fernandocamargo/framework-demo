import type { Page, Route } from "@playwright/test";

import {
  detailedCarts,
  pagedCarts,
  picture,
  PICTURES,
  users,
} from "../../src/clients/dummyjson/fixtures.ts";
import { API_URL as BASE_URL, mockSession } from "./session.ts";

export const serveCarts = (route: Route) =>
  route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: { carts: pagedCarts, total: pagedCarts.length },
  });

export const serveUsers = (route: Route) =>
  route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: { total: users.length, users },
  });

export const mockOrders = async (page: Page) => {
  await mockSession(page);
  await page.route(`${BASE_URL}/carts?*`, serveCarts);
  await page.route(`${BASE_URL}/users?*`, serveUsers);
  await page.route(`${BASE_URL}/carts/*`, serveCart);
  await page.route(`${BASE_URL}/users/*`, serveUser);
  await page.route(PICTURES, servePicture);
};

export const match = (identifier: string, value: { id: number }) =>
  String(value.id) === identifier;

export const serveCart = (route: Route) => {
  const identifier =
    new URL(route.request().url()).pathname.split("/").at(-1) ?? "";

  const cart = detailedCarts.find(match.bind(undefined, identifier));

  return route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: cart ?? { message: "Cart not found." },
    status: cart ? 200 : 404,
  });
};

export const serveUser = (route: Route) => {
  const identifier =
    new URL(route.request().url()).pathname.split("/").at(-1) ?? "";

  const user = users.find(match.bind(undefined, identifier));

  return route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: user ?? { message: "User not found." },
    status: user ? 200 : 404,
  });
};

export const servePicture = (route: Route) =>
  route.fulfill({ body: picture, contentType: "image/svg+xml" });
