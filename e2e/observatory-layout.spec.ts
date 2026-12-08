import { expect, test } from "@playwright/test";
import type { Page, Route } from "@playwright/test";
import { firstValueFrom, Subject } from "rxjs";

import {
  BASE_URL,
  EVENTS_PATH,
  SOCKET_URL,
} from "../src/clients/emsc/constants.ts";
import { coast, describe, ridge } from "../src/clients/emsc/fixtures.ts";
import { mockTrams } from "./fixtures/trams.ts";

export const MAP =
  '[class~="components/app/routes/observatory/components/trams/components/map"]';

export const matches = (url: URL) =>
  url.origin === BASE_URL && url.pathname === EVENTS_PATH;

export const holds = (url: URL) =>
  matches(url) && !url.searchParams.has("eventid");

export const serve = (route: Route) => {
  const identifier = new URL(route.request().url()).searchParams.get("eventid");

  return route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: identifier ? describe(identifier) : { features: [ridge, coast] },
  });
};

export const hold = (held: Route[], ready: Subject<void>, route: Route) => {
  held.push(route);
  ready.next();
};

export const release = (route: Route) => route.fallback();

export const ignore = () => undefined;

export const serveImage = (route: Route) =>
  route.fulfill({
    path: `${import.meta.dirname}/../src/components/app/routes/observatory/components/seismic/blue-marble.jpg`,
  });

export const inspect = (container: HTMLElement) => {
  const { height, width } = container.getBoundingClientRect();
  const images = [];
  const canvases = [];

  for (const image of Array.from(container.querySelectorAll("img"))) {
    const bounds = image.getBoundingClientRect();
    images.push({ height: bounds.height, width: bounds.width });
  }

  for (const canvas of Array.from(container.querySelectorAll("canvas"))) {
    const bounds = canvas.getBoundingClientRect();
    canvases.push({
      buffer: { height: canvas.height, width: canvas.width },
      rendered: { height: bounds.height, width: bounds.width },
    });
  }

  return { canvases, container: { height, width }, images };
};

export async function verify({ page }: { page: Page }) {
  await mockTrams(page);
  await page.routeWebSocket(SOCKET_URL, ignore);
  await page.route("https://api.mapbox.com/**", serveImage);
  await page.route(matches, serve);
  const held: Route[] = [];
  const ready = new Subject<void>();
  const requested = firstValueFrom(ready);
  await page.route(holds, hold.bind(undefined, held, ready));
  await page.goto("/observatory");
  await requested;
  const trams = page.getByRole("region", { name: "Helsinki trams" });
  const map = trams.locator(MAP);
  await expect(map.locator("img")).not.toHaveJSProperty("naturalWidth", 0);
  await expect(trams).toContainText("1 tram in view");
  await page.evaluate("document.fonts.ready");
  const before = await map.evaluate(inspect);
  await Promise.all(held.map(release));
  await expect(
    page.getByRole("button", { name: /California Coast/i }),
  ).toBeVisible();
  await expect(page.getByRole("rowheader", { name: "PAC" })).toBeVisible();
  const after = await map.evaluate(inspect);
  expect(after).toEqual(before);
}

test("the tram map keeps its size when the seismic catalogue arrives", verify);
