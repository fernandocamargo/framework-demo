import { expect, test } from "@playwright/test";
import type { Route, WebSocketRoute } from "@playwright/test";
import path from "node:path";

import {
  BASE_URL,
  EVENTS_PATH,
  SOCKET_URL,
} from "../src/clients/emsc/constants.ts";
import { andes, coast, describe, ridge } from "../src/clients/emsc/fixtures.ts";
import { position, publish } from "../src/clients/hsl/fixtures.ts";
import {
  POLL_MS,
  RECONNECT_MS,
} from "../src/services/earthquakes/constants.ts";
import { POSITION_BATCH_MS } from "../src/services/trams/constants.ts";
import { mockReport } from "./fixtures/report.ts";
import { mockTrams } from "./fixtures/trams.ts";

test("reconciles live events, polls the catalogue, stops after leaving, and keeps the pick on a return", async ({
  page,
}) => {
  let socket: undefined | WebSocketRoute;
  let closed = false;
  let reads = 0;
  let coastDetails = 0;
  let releaseRevision: () => void = () => undefined;

  const mapRequests: string[] = [];

  const revision = new Promise<void>((resolve) => {
    releaseRevision = resolve;
  });

  await mockReport(page);
  const trams = await mockTrams(page);

  await page.routeWebSocket(SOCKET_URL, (route) => {
    socket = route;
    route.onClose(() => {
      closed = true;
    });
  });
  await page.route(
    (url) => url.origin === BASE_URL && url.pathname === EVENTS_PATH,
    async (route) => {
      const id = new URL(route.request().url()).searchParams.get("eventid");
      const headers = { "access-control-allow-origin": "*" };

      if (id) {
        if (id === "coast" && ++coastDetails > 1) await revision;

        return route.fulfill({ headers, json: describe(id) });
      }

      reads++;

      return route.fulfill({
        headers,
        json: {
          features: reads === 1 ? [ridge, coast] : [ridge, coast, andes],
        },
      });
    },
  );
  await page.route("https://api.mapbox.com/**", (route) => {
    const url = new URL(route.request().url());

    if (url.searchParams.get("access_token") === "pk.fixture")
      mapRequests.push(url.pathname);

    return route.fulfill({
      path: path.resolve(
        import.meta.dirname,
        "../src/components/app/routes/observatory/components/seismic/blue-marble.jpg",
      ),
    });
  });
  await page.clock.install();
  await page.goto("/observatory");

  await expect(
    page.getByRole("heading", { name: "Seismic observatory" }),
  ).toBeVisible();
  const blueMarble = page.locator('img[src*="blue-marble"]');
  await blueMarble.scrollIntoViewIfNeeded();
  await expect(blueMarble).toHaveJSProperty("naturalWidth", 2048);
  await expect(page.locator('img[src*="helsinki"]')).not.toHaveJSProperty(
    "naturalWidth",
    0,
  );
  await expect.poll(() => trams.subscriptions).toBe(1);
  await expect(async () => {
    await page.clock.fastForward(POSITION_BATCH_MS + 100);
    await expect(
      page.getByRole("region", { name: "Helsinki trams" }),
    ).toContainText("1 tram in view", { timeout: 300 });
  }).toPass({ intervals: [50, 100, 200], timeout: 10_000 });
  await expect(
    page
      .getByRole("region", { name: "Seismic observatory" })
      .getByRole("status"),
  ).toHaveText("WebSocket live");
  await expect(page.getByRole("rowheader", { name: "PAC" })).toBeVisible();
  await page.getByRole("button", { name: /California Coast/i }).click();
  await expect(page.getByRole("rowheader", { name: "CAL" })).toBeVisible();

  if (!process.env.E2E_URL)
    await expect
      .poll(() =>
        mapRequests.some((url) => url.includes("-122.4000,37.7000,7")),
      )
      .toBe(true);

  socket?.send(
    JSON.stringify({
      action: "update",
      data: {
        ...coast,
        properties: {
          ...coast.properties,
          lastupdate: "2026-11-23T10:02:00Z",
          mag: 4.2,
        },
      },
    }),
  );
  await expect(
    page.getByRole("button", { name: /M 4\.2 California Coast/i }),
  ).toBeVisible();
  await expect.poll(() => coastDetails).toBe(2);
  await expect(page.getByRole("rowheader", { name: "CAL" })).toBeVisible();
  releaseRevision();

  await expect(async () => {
    await page.clock.fastForward(POLL_MS + 100);
    await expect(
      page.getByRole("button", { name: /Central Andes/i }),
    ).toBeVisible({ timeout: 300 });
  }).toPass({ intervals: [50, 100, 200], timeout: 10_000 });
  await expect(
    page.getByRole("button", { name: /M 4\.2 California Coast/i }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("link", { exact: true, name: "Report" }).click();
  await expect(
    page.getByRole("table", { name: "USD reference rates" }),
  ).toBeVisible();
  await expect.poll(() => closed).toBe(true);
  await expect.poll(() => trams.closed).toBe(true);
  const finalReads = reads;

  await page.clock.fastForward(POLL_MS + 100);
  expect(reads).toBe(finalReads);

  // The panel's flow persists for the tab: a return shows the person's pick, and
  // its stations, without reading them again; so does a reload.
  await page.getByRole("link", { exact: true, name: "Maps" }).click();
  await expect(
    page.getByRole("button", { name: /M 4\.2 California Coast/i }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("rowheader", { name: "CAL" })).toBeVisible();

  await page.reload();
  await expect(
    page.getByRole("button", { name: /California Coast/i }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("rowheader", { name: "CAL" })).toBeVisible();
  expect(coastDetails).toBe(2);
});

test("catalogue retry keeps the live tram map mounted", async ({ page }) => {
  const trams = await mockTrams(page);
  let unavailable = true;

  await page.routeWebSocket(SOCKET_URL, () => {});
  await page.route(
    (url) => url.origin === BASE_URL && url.pathname === EVENTS_PATH,
    (route) =>
      route.fulfill({
        headers: { "access-control-allow-origin": "*" },
        json: { features: [] },
        status: unavailable ? 503 : 200,
      }),
  );
  await page.clock.install();
  await page.goto("/observatory");

  const tramMap = page.getByRole("region", { name: "Helsinki trams" });
  const seismic = page.getByRole("region", { name: "Seismic observatory" });

  await expect(seismic.getByRole("alert")).toContainText(
    "The seismic catalogue could not be loaded.",
  );
  await expect.poll(() => trams.subscriptions).toBe(1);
  await expect(async () => {
    await page.clock.fastForward(POSITION_BATCH_MS + 100);
    await expect(tramMap).toContainText("1 tram in view", { timeout: 300 });
  }).toPass({ intervals: [50, 100, 200], timeout: 10_000 });
  const original = await tramMap.elementHandle();

  unavailable = false;
  await seismic.getByRole("button", { name: "Try again" }).click();
  await expect(seismic).toContainText("0 earthquakes");
  await expect(tramMap).toContainText("1 tram in view");
  expect(
    await tramMap.evaluate((node, previous) => node === previous, original),
  ).toBe(true);
  expect(trams.subscriptions).toBe(1);
});

test("leaving Maps aborts the pending catalogue fetch", async ({ page }) => {
  let release: () => void = () => undefined;

  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });

  await mockReport(page);
  await mockTrams(page);
  await page.route(
    (url) => url.origin === BASE_URL && url.pathname === EVENTS_PATH,
    async (route) => {
      await pending;
      await route.abort().catch(() => undefined);
    },
  );

  try {
    const requested = page.waitForRequest(
      (request) => new URL(request.url()).origin === BASE_URL,
    );

    await page.goto("/observatory");
    const catalogue = await requested;

    const aborted = page.waitForEvent(
      "requestfailed",
      (request) => request === catalogue,
    );

    await page.getByRole("link", { exact: true, name: "Report" }).click();
    await expect(
      page.getByRole("table", { name: "USD reference rates" }),
    ).toBeVisible();
    await aborted;
  } finally {
    release();
  }
});

/** The tab's storage when site data is blocked: reading it throws. Runs in the page. */
export function refuseRead() {
  const get = Storage.prototype.getItem;

  Storage.prototype.getItem = function read(this: Storage, key: string) {
    if (this === sessionStorage)
      throw new DOMException("Storage is unavailable", "SecurityError");

    return get.call(this, key);
  };
}

/** The tab's storage when it is full: writing to it throws. Runs in the page. */
export function refuseWrite() {
  const set = Storage.prototype.setItem;

  Storage.prototype.setItem = function write(
    this: Storage,
    key: string,
    value: string,
  ) {
    if (this === sessionStorage)
      throw new DOMException("Storage quota exceeded", "QuotaExceededError");

    set.call(this, key, value);
  };
}

/** The catalogue with two earthquakes, and one station for any earthquake's arrivals. */
export const serveCatalogue = (route: Route) => {
  const id = new URL(route.request().url()).searchParams.get("eventid");
  const headers = { "access-control-allow-origin": "*" };

  if (!id)
    return route.fulfill({ headers, json: { features: [ridge, coast] } });

  return route.fulfill({ headers, json: describe(id, "PAC") });
};

test("EMSC reconnects after a dropped socket and displays a new earthquake", async ({
  page,
}) => {
  const connections: WebSocketRoute[] = [];

  await mockTrams(page);
  await page.routeWebSocket(SOCKET_URL, (socket) => {
    connections.push(socket);
  });
  await page.route(
    (url) => url.origin === BASE_URL && url.pathname === EVENTS_PATH,
    serveCatalogue,
  );
  await page.clock.install();
  await page.goto("/observatory");

  const seismic = page.getByRole("region", { name: "Seismic observatory" });
  const status = seismic.locator("output[data-socket]");
  const earthquake = seismic.getByRole("button", { name: /Central Andes/i });

  await expect(status).toHaveText("WebSocket live");
  await expect(earthquake).toHaveCount(0);
  expect(connections).toHaveLength(1);
  await connections[0]?.close();
  await expect(status).toHaveText("Reconnecting");
  await page.clock.runFor(RECONNECT_MS);
  await expect(status).toHaveText("WebSocket live");
  expect(connections).toHaveLength(2);

  connections[1]?.send(JSON.stringify({ action: "update", data: andes }));
  await expect(earthquake).toBeVisible();
});

test("HSL MQTT reconnects and renders new tram positions", async ({ page }) => {
  const trams = await mockTrams(page);

  await page.routeWebSocket(SOCKET_URL, () => {});
  await page.route(
    (url) => url.origin === BASE_URL && url.pathname === EVENTS_PATH,
    serveCatalogue,
  );
  await page.clock.install();
  await page.goto("/observatory");

  const tramMap = page.getByRole("region", { name: "Helsinki trams" });

  await expect(tramMap).toContainText("1 tram in view");
  expect(trams.connections).toBe(1);
  expect(trams.subscriptions).toBe(1);
  await trams.close();
  await page.clock.runFor(5000);
  await expect.poll(() => trams.subscriptions).toBe(2);
  expect(trams.connections).toBe(2);

  const payload = new TextEncoder().encode(
    JSON.stringify({
      VP: { ...position.VP, desi: "9", lat: 60.18, tsi: 2, veh: 9 },
    }),
  );

  const header = publish.slice(0, 5);
  header[1] = payload.length + 3;
  trams.send(new Uint8Array([...header, ...payload]));

  await expect(tramMap).toContainText("2 trams in view");
  await expect(tramMap.getByText("9", { exact: true })).toBeVisible();
});

// Persistence is required of the tab: a storage that refuses the seismic
// flow's read or write shows the Maps error layer, in place of the route.
for (const [operation, refuse] of [
  ["read", refuseRead],
  ["write", refuseWrite],
] as const)
  test(`a tab storage that refuses the ${operation} shows the Maps error layer`, async ({
    page,
  }) => {
    await mockTrams(page);
    await page.routeWebSocket(SOCKET_URL, () => {});
    await page.route(
      (url) => url.origin === BASE_URL && url.pathname === EVENTS_PATH,
      serveCatalogue,
    );
    await page.addInitScript(refuse);
    await page.goto("/observatory");

    await expect(
      page
        .getByRole("alert")
        .filter({ has: page.getByRole("button", { name: "Try again" }) }),
    ).toContainText("The maps could not be loaded.");
    await expect(
      page.getByRole("region", { name: "Helsinki trams" }),
    ).toHaveCount(0);
  });
