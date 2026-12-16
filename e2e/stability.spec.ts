import { expect, test } from "@playwright/test";
import type { Locator, Page, WebSocketRoute } from "@playwright/test";
import { setTimeout } from "node:timers/promises";

import { catalogue, reviews } from "../src/clients/dummyjson/fixtures.ts";
import {
  BASE_URL,
  EVENTS_PATH,
  SOCKET_URL,
} from "../src/clients/emsc/constants.ts";
import { andes, describe, ridge } from "../src/clients/emsc/fixtures.ts";
import { KRAKEN_SOCKET } from "../src/clients/kraken/constants.ts";
import { trade } from "../src/clients/kraken/fixtures.ts";
import SKINS from "../src/store/slices/settings/style/skin/options.ts";
import { settle } from "./fixtures/navigation.ts";
import {
  mockProducts,
  respondProduct,
  serveProducts,
} from "./fixtures/products.ts";
import { mockReport } from "./fixtures/report.ts";
import { API_URL } from "./fixtures/session.ts";
import { mockTrams } from "./fixtures/trams.ts";

type Skin = (typeof SKINS)[number];

declare global {
  interface Window {
    layoutShifts: RecordedShift[];
  }
}

type LayoutShift = PerformanceEntry & {
  hadRecentInput: boolean;
  sources: {
    currentRect: DOMRectReadOnly;
    node: Node | null;
    previousRect: DOMRectReadOnly;
  }[];
  value: number;
};

type RecordedShift = {
  hadRecentInput: boolean;
  sources: {
    className: string | undefined;
    delta: number[];
    startTime: number;
    tag: string | undefined;
    text: string | undefined;
    value: number;
  }[];
  value: number;
};

const prepare = async (
  page: Page,
  skin: Skin,
  width: number,
  latency: number,
) => {
  await page.setViewportSize({ height: 844, width });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript((name) => {
    window.layoutShifts = [];
    new PerformanceObserver((records) => {
      const entries = records
        .getEntries()
        .filter(
          (entry): entry is LayoutShift =>
            "hadRecentInput" in entry &&
            typeof entry.hadRecentInput === "boolean" &&
            "sources" in entry &&
            Array.isArray(entry.sources),
        );

      window.layoutShifts.push(
        ...entries.map(({ hadRecentInput, sources, startTime, value }) => ({
          hadRecentInput,
          sources: sources.map(({ currentRect, node, previousRect }) => ({
            className:
              node && "className" in node
                ? String(node.className)
                : node?.parentElement?.className,
            delta: [
              currentRect.x - previousRect.x,
              currentRect.y - previousRect.y,
              currentRect.width - previousRect.width,
              currentRect.height - previousRect.height,
            ],
            startTime,
            tag: node?.nodeName,
            text: node?.textContent?.trim().slice(0, 40),
            value,
          })),
          value,
        })),
      );
    }).observe({ buffered: true, type: "layout-shift" });

    localStorage.setItem(
      "persist:stockroom-session",
      JSON.stringify({
        _persist: JSON.stringify({ rehydrated: true, version: 1 }),
        "settings/style/mode": JSON.stringify("light"),
        "settings/style/skin": JSON.stringify(name),
      }),
    );
  }, skin);

  if (latency)
    await page.route("**/assets/*.js", async (route) => {
      await setTimeout(latency);
      await route.continue();
    });
};

const shifts = (page: Page, includeInput = false) =>
  page.evaluate(async (all) => {
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });

    const entries = window.layoutShifts.filter(
      (entry) => all || !entry.hadRecentInput,
    );

    return {
      sources: entries.flatMap(({ sources }) => sources),
      value: entries.reduce((sum, entry) => sum + entry.value, 0),
    };
  }, includeInput);

const expectStable = async (page: Page) => {
  const { sources, value } = await shifts(page);
  expect(value, JSON.stringify(sources)).toBeLessThanOrEqual(0.005);
};

const bounds = async (locator: Locator) => {
  await expect(locator).toBeVisible();
  const box = await locator.boundingBox();

  if (!box) throw new Error("Could not measure the visible element");

  return box;
};

const mockSeismic = async (page: Page) => {
  let socket: undefined | WebSocketRoute;
  await page.routeWebSocket(SOCKET_URL, (route) => {
    socket = route;
  });
  await page.route(
    (url) => url.origin === BASE_URL && url.pathname === EVENTS_PATH,
    (route) => {
      const id = new URL(route.request().url()).searchParams.get("eventid");

      return route.fulfill({
        headers: { "access-control-allow-origin": "*" },
        json: id ? describe(id) : { features: [ridge] },
      });
    },
  );

  return () => socket;
};

for (const skin of SKINS) {
  for (const width of skin === "atelier" ? [320, 390, 1280] : [390, 1280]) {
    for (const latency of [0, 120]) {
      test.describe(`${skin} at ${width}px with ${latency}ms chunk latency`, () => {
        test.beforeEach(async ({ page }) => {
          test.skip(
            test.info().project.name !== "chromium",
            "Uses Chromium layout-shift entries",
          );
          await prepare(page, skin, width, latency);
        });

        test("product list, detail, and bulk price stay stable", async ({
          baseURL,
          context,
          page,
        }) => {
          await mockProducts(page);
          await context.addCookies([
            {
              name: "demoAccount",
              url: new URL("/api", baseURL).href,
              value: "emilys",
            },
          ]);
          await page.goto("/products");
          await expect(
            page.getByRole("link", { exact: true, name: "Desk" }),
          ).toBeVisible();
          await expectStable(page);

          let releaseReviews = () => {};

          const pendingReviews = new Promise<void>((resolve) => {
            releaseReviews = resolve;
          });

          await page.route(
            "**/api/products/4?select=reviews",
            async (route) => {
              await pendingReviews;
              await route.fulfill({ json: { reviews } });
            },
          );
          await page.goto("/products/4");

          const dialog = page.getByRole("dialog", {
            exact: true,
            name: "Desk",
          });

          const sheet = page.locator(".react-aria-Modal");
          await expect(
            dialog.getByRole("img", { name: "Desk, picture 1" }),
          ).toBeVisible();
          const before = await bounds(sheet);
          releaseReviews();
          await expect(
            dialog.getByText("A useful reading light."),
          ).toBeAttached();
          expect((await bounds(sheet)).y).toBeCloseTo(before.y, 0);
          await expectStable(page);

          await page.goto("/products/bulk-price");
          const bulk = page.getByRole("dialog", { name: "Bulk price change" });
          await expect(
            bulk.getByRole("checkbox", { exact: true, name: "Desk" }),
          ).toBeVisible();
          await expectStable(page);
        });

        test("first trade and a full trade feed leave the rate table in place", async ({
          page,
        }) => {
          await mockReport(page);
          let socket: undefined | WebSocketRoute;
          await page.routeWebSocket(KRAKEN_SOCKET, (route) => {
            route.onMessage(() => {
              socket = route;
            });
          });
          await page.goto("/report");
          await expect.poll(() => Boolean(socket)).toBe(true);

          const rates = page.getByRole("table", {
            name: "USD reference rates",
          });

          const exportButton = page.getByRole("button", {
            name: "Export current results",
          });

          const initialRates = await bounds(rates);
          const initialExport = await bounds(exportButton);

          const trades = page.getByRole("table", {
            name: "Latest BTC/USD trades",
          });

          socket?.send(JSON.stringify({ channel: "trade", data: [trade] }));
          await expect(trades.getByRole("row")).toHaveCount(2);
          expect(await bounds(rates)).toEqual(initialRates);
          expect(await bounds(exportButton)).toEqual(initialExport);

          const batch = Array.from({ length: 7 }, (_, index) => ({
            ...trade,
            trade_id: trade.trade_id + index + 1,
          }));

          socket?.send(JSON.stringify({ channel: "trade", data: batch }));
          await expect(trades.getByRole("row")).toHaveCount(9);
          expect(await bounds(rates)).toEqual(initialRates);
          expect(await bounds(exportButton)).toEqual(initialExport);
          await expectStable(page);
        });

        test("live trams and earthquakes keep their status and section bounds", async ({
          page,
        }) => {
          const trams = await mockTrams(page, false);
          const seismicSocket = await mockSeismic(page);
          await page.goto("/observatory");

          const pins = page
            .getByRole("region", { name: "Helsinki trams" })
            .getByRole("status");

          const credit = page.getByText("HSL / Digitransit");

          const seismic = page.getByRole("region", {
            name: "Seismic observatory",
          });

          await expect(
            seismic.getByRole("button", { name: /Pacific Ridge/i }),
          ).toBeVisible();
          const before = await bounds(pins);
          const creditBefore = await bounds(credit);
          const seismicBefore = await bounds(seismic);
          await expect.poll(() => trams.subscriptions).toBe(1);
          trams.send();
          await expect(pins).toHaveText("1 tram in view");
          expect(await bounds(pins)).toEqual(before);
          expect(await bounds(credit)).toEqual(creditBefore);

          seismicSocket()?.send(
            JSON.stringify({ action: "create", data: andes }),
          );
          await expect(
            seismic.getByRole("button", { name: /Central Andes/i }),
          ).toBeAttached();
          expect(await bounds(seismic)).toEqual(seismicBefore);
          await expectStable(page);
        });
      });
    }
  }
}

const scroll = (page: Page) => page.evaluate(() => window.scrollY);

const addProducts = async (page: Page) => {
  const sample = catalogue[0];

  if (!sample) throw new Error("Missing catalogue fixture");

  const products = Array.from({ length: 60 }, (_, index) => ({
    ...sample,
    id: index + 1,
    title: `Item ${String(index + 1).padStart(2, "0")}`,
  }));

  await page.route(
    `${API_URL}/products?*`,
    serveProducts.bind(undefined, products),
  );
  await page.route(
    /\/api\/products\/\d+(?:\?|$)/,
    respondProduct.bind(undefined, products, Promise.resolve(), false),
  );
};

for (const skin of ["saas", "atelier"] as const) {
  for (const width of skin === "atelier" ? [320, 390, 1280] : [390, 1280])
    test(`${skin} palette preserves scroll at ${width}px`, async ({ page }) => {
      test.skip(
        test.info().project.name !== "chromium",
        "Uses Chromium layout-shift entries",
      );
      await prepare(page, skin, width, 120);
      await mockProducts(page);
      await addProducts(page);
      await page.goto("/products");
      await expect(
        page.getByRole("link", { exact: true, name: "Item 01" }),
      ).toBeVisible();
      await page.evaluate(() => window.scrollTo(0, 450));
      const before = await scroll(page);
      const beforeShifts = (await shifts(page, true)).value;
      expect(before).toBeGreaterThan(0);

      await page.getByRole("button", { name: "Command palette" }).click();
      const dialog = page.getByRole("dialog", { name: "Command palette" });
      await expect(dialog).toBeVisible();
      const overlay = page.locator(".react-aria-ModalOverlay");
      await expect(overlay).toHaveCSS("position", "fixed");
      expect(await scroll(page)).toBe(before);
      expect((await shifts(page, true)).value).toBe(beforeShifts);
    });
}

test("the Network lab badge and a pending request leave Feature flags in place", async ({
  page,
}) => {
  await mockProducts(page);
  await page.goto("/products");
  await expect(
    page.getByRole("link", { exact: true, name: "Desk" }),
  ).toBeVisible();
  const flags = page.getByRole("button", { name: "Feature flags" });
  const initial = await bounds(flags);
  await page.getByRole("button", { name: "Network lab" }).click();
  const lab = page.getByRole("complementary", { name: "Network lab" });
  const latency = lab.getByRole("slider", { name: "Latency" });
  await latency.press("ArrowRight");
  await expect(
    page.getByRole("button", { name: "Network lab, 1 fault on" }),
  ).toBeVisible();
  expect(Math.abs((await bounds(flags)).x - initial.x)).toBeLessThanOrEqual(1);
  await latency.press("Home");
  await expect(
    page.getByRole("button", { exact: true, name: "Network lab" }),
  ).toBeVisible();
  expect(Math.abs((await bounds(flags)).x - initial.x)).toBeLessThanOrEqual(1);
  await lab.getByRole("button", { name: "Close the network lab" }).click();

  let release = () => {};

  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });

  await page.route("**/api/products/search?*", async (route) => {
    await pending;
    await route.fallback();
  });
  const request = page.waitForRequest("**/api/products/search?*");
  await page.getByRole("searchbox", { name: "Search products" }).fill("lamp");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await request;
  expect(Math.abs((await bounds(flags)).x - initial.x)).toBeLessThanOrEqual(1);
  release();
  await expect(
    page.getByRole("link", { exact: true, name: "Lamp A" }),
  ).toBeVisible();
  expect(Math.abs((await bounds(flags)).x - initial.x)).toBeLessThanOrEqual(1);
});

test("product dialogs leave a scrolled catalogue on its current page", async ({
  baseURL,
  context,
  page,
}) => {
  await mockProducts(page);
  await addProducts(page);
  await context.addCookies([
    {
      name: "demoAccount",
      url: new URL("/api", baseURL).href,
      value: "emilys",
    },
  ]);
  await page.goto("/products?page=2");
  await expect(
    page.getByRole("link", { exact: true, name: "Item 13" }),
  ).toBeVisible();

  for (const [label, dialog] of [
    ["New product", "New product"],
    ["Bulk price change", "Bulk price change"],
    ["Delete Item 13", "Delete Item 13?"],
  ] as const) {
    const link = page.getByRole("link", { exact: true, name: label });
    await expect(link).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 400));
    const before = await scroll(page);
    expect(before).toBeGreaterThan(0);
    // Keep the viewport in place when following a link above the visible rows.
    await link.dispatchEvent("click");
    const opened = page.getByRole("dialog").or(page.getByRole("alertdialog"));
    await expect(opened).toBeVisible();
    await expect(opened).toHaveAccessibleName(
      new RegExp(dialog.replace("?", String.raw`\?`)),
    );
    await settle(page);
    expect(Math.abs((await scroll(page)) - before)).toBeLessThanOrEqual(1);
    await opened.getByRole("button", { exact: true, name: "Close" }).click();
    await expect(opened).toHaveCount(0);
  }
});

test("the guided tour keeps the same bottom edge between steps", async ({
  page,
}) => {
  await mockProducts(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/products");
  await page.getByRole("button", { name: "Take the tour" }).click();
  const panel = page.getByRole("complementary", { name: "Guided tour" });
  const next = panel.locator("menu li").last().getByRole("button");
  const initial = await bounds(panel);
  const initialBottom = initial.y + initial.height;
  await next.click();
  await expect(
    panel.getByRole("heading", { name: "A product opens over the list" }),
  ).toBeVisible();
  const second = await bounds(panel);
  expect(second.y + second.height).toBeCloseTo(initialBottom, 0);
  await next.click();
  await expect(
    panel.getByRole("heading", { name: "Live trades and rates stay still" }),
  ).toBeVisible();
  const third = await bounds(panel);
  expect(third.y + third.height).toBeCloseTo(initialBottom, 0);
});
