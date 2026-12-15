import { expect, test } from "@playwright/test";
import type { Locator, Page, Route, WebSocketRoute } from "@playwright/test";

import { BASE_URL as COUNTRIES_URL } from "../src/clients/countries/constants.ts";
import { BASE_URL, RATES_PATH } from "../src/clients/frankfurter/constants.ts";
import { KRAKEN_SOCKET, RETRY_MS } from "../src/clients/kraken/constants.ts";
import {
  trade as fixtureTrade,
  snapshot,
} from "../src/clients/kraken/fixtures.ts";
import { TRADE_BATCH_MS } from "../src/services/trades/constants.ts";
import { check } from "./fixtures/microdata.ts";
import { settle } from "./fixtures/navigation.ts";
import { mockReport } from "./fixtures/report.ts";
import { choose } from "./fixtures/settings.ts";

/** The folder that owns a stylesheet. */
export const readOwner = (sheet: Locator) =>
  sheet.getAttribute("data-component");

/** Orders folder paths alphabetically. */
export const compareOwners = (left: null | string, right: null | string) =>
  (left ?? "").localeCompare(right ?? "");

test.beforeEach(({ page }) => mockReport(page));

export const hold = (held: Route[], route: Route) => {
  held.push(route);
};

export const release = (route: Route) => route.fallback();

export const matchesRates = (url: URL) =>
  url.origin === BASE_URL && url.pathname === RATES_PATH;

export const countHeld = (held: Route[]) => held.length;

export const checkLocalRates = async ({ page }: { page: Page }) => {
  const held: Route[] = [];
  await page.route(matchesRates, hold.bind(undefined, held));
  await page.goto("/report");
  const article = page.getByRole("article");

  await expect(article.locator('[itemprop="abstract"]')).toBeVisible();
  await expect.poll(countHeld.bind(undefined, held)).toBe(1);
  await expect(
    page.locator('[itemtype="https://schema.org/WebPage"]'),
  ).not.toHaveAttribute("aria-busy");
  await expect(page.getByRole("status")).toHaveText("Reading exchange rates…");
  await expect(page.getByRole("table")).toHaveCount(0);
  await held[0]?.fallback();
  await expect(
    page.getByRole("region", { name: "The dollar fell 4% against BRL" }),
  ).toBeVisible();
  await expect(
    page.getByRole("table", { name: "USD reference rates" }),
  ).toBeVisible();
};

test(
  "Report paints its abstract before its local rates read completes",
  checkLocalRates,
);

export const checkHeader = async (page: Page, mode: "dark" | "light") => {
  const held: Route[] = [];

  await page.route(
    (url) =>
      url.origin === COUNTRIES_URL ||
      (url.origin === BASE_URL && url.pathname === RATES_PATH),
    hold.bind(undefined, held),
  );
  await page.goto("/report");
  await choose(page, "en-US", "default", mode);
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("dialog", { name: /^Preferences:/ }),
  ).toBeHidden();

  const article = page.getByRole("article");
  const header = article.locator(":scope > header");
  const heading = header.getByRole("heading", { level: 2 });

  const abstract = article
    .locator('[itemprop="abstract"]')
    .filter({ visible: true });

  const result = article.locator(":scope > section");

  await expect(
    page.getByRole("heading", { level: 2, name: "Exchange rates" }),
  ).toBeVisible();
  await expect(abstract).toBeVisible();
  await expect(result).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Rates from Frankfurter" }),
  ).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Reading exchange rates…");
  await expect.poll(() => held.length).toBe(2);
  await expect(page.getByRole("table")).toHaveCount(0);
  await check(page);
  const original = await header.elementHandle();
  const bounds = await header.boundingBox();
  const titleBounds = await heading.boundingBox();
  const abstractBounds = await abstract.boundingBox();
  const placeholder = await result.boundingBox();

  expect(placeholder?.height).toBeGreaterThanOrEqual(450);
  await expect(result.locator('dl[aria-hidden="true"] > div')).toHaveCount(5);
  await expect(
    result.locator("[data-rates-table-placeholder] tbody > tr"),
  ).toHaveCount(7);

  await Promise.all(held.map(release));
  await expect(
    page.getByRole("table", { name: "USD reference rates" }),
  ).toBeVisible();
  expect(await header.boundingBox()).toEqual(bounds);
  expect(await heading.boundingBox()).toEqual(titleBounds);
  expect(await abstract.boundingBox()).toEqual(abstractBounds);
  expect((await result.boundingBox())?.y).toBe(placeholder?.y);
  await expect(header.locator('[itemprop="abstract"]')).toBeVisible();
  await expect(abstract).toContainText(
    "USD reference rates over the past 7 calendar days",
  );
  expect(
    await header.evaluate((node, previous) => node === previous, original),
  ).toBe(true);
  await expect(
    page.getByRole("heading", { name: "The dollar fell 4% against BRL" }),
  ).toHaveJSProperty("tagName", "H3");
  await check(page);
};

test("the static Report header paints while both data reads wait", async ({
  page,
}) => checkHeader(page, "light"));

test("the dark Report header keeps its text and result in place when data arrives", async ({
  page,
}) => checkHeader(page, "dark"));

test("the report is the default route and loads its styles", async ({
  page,
}) => {
  const shellHeader = page.locator('[class~="components/app"] > header');
  const report = page.locator('[class~="components/app/routes/report"]');
  const root = page.locator('#root > [class~="components/root"]');
  const skins = page.locator("head style[data-skin][data-component]");

  const rootStyle = page.locator(
    'head style[data-component="components/root"][data-skin="default"][media="all"]',
  );

  await page.goto("/");
  await expect(page).toHaveURL(/\/report$/);
  await expect(
    page.getByRole("heading", { name: "The dollar fell 4% against BRL" }),
  ).toBeVisible();
  const table = page.getByRole("table", { name: "USD reference rates" });

  await expect(table.getByRole("row")).toHaveCount(8);
  await expect(table.getByRole("row", { name: /EUR/ })).toContainText("0.8750");

  const brazil = page.getByText("Brazil", { exact: true });

  await expect(brazil).toBeHidden();
  await page
    .getByText("Where currencies are listed", { exact: true })
    .press("Enter");
  await expect(brazil).toBeVisible();
  await expect(shellHeader).toHaveCSS("position", "sticky");
  await expect(report).toHaveCSS("display", "grid");
  await expect(root).toHaveCSS("--header", "48px");
  await expect(page.locator("body")).toHaveCSS("--header", "");
  await expect(rootStyle).toHaveCount(1);
  // Root's and the App's skins, the header's account, keyboard help and command palette, the
  // footer's preferences and their choices, the skins of the active Report and its loaded children,
  // and the toasts container. Unvisited routes, error layers, and lazy panels load no skins on
  // startup.
  await expect(skins).toHaveCount(15);
  const owners = await Promise.all((await skins.all()).map(readOwner));

  expect(owners.sort(compareOwners)).toEqual([
    "components/app",
    "components/app/components/flags",
    "components/app/components/keyboard",
    "components/app/components/palette",
    "components/app/components/session",
    "components/app/components/settings",
    "components/app/components/settings/components/choice",
    "components/app/components/table",
    "components/app/routes/report",
    "components/app/routes/report/components/quote",
    "components/app/routes/report/components/rates",
    "components/app/routes/report/components/trades",
    "components/app/routes/report/components/trades/components/trade",
    "components/root",
    "components/root/components/toasts",
  ]);

  for (const owner of new Set(owners)) {
    const active = page.locator(
      `head style[data-component="${owner}"][data-skin][media="all"]`,
    );

    await expect(active).toHaveCount(1);
    await expect(active).toHaveAttribute("data-skin", "default");
  }
});

test("rates remain usable when the country lookup fails", async ({ page }) => {
  await page.route(
    (url) => url.origin === COUNTRIES_URL,
    (route) =>
      route.fulfill({
        headers: { "access-control-allow-origin": "*" },
        json: { errors: [{ message: "Country lookup failed" }] },
      }),
  );

  await page.goto("/report");
  await expect(
    page.getByRole("table", { name: "USD reference rates" }),
  ).toBeVisible();
  await expect(
    page
      .getByText("Currency locations are unavailable")
      .filter({ visible: true }),
  ).toBeVisible();
  await expect(page.getByRole("article").locator("details")).toHaveCount(0);
});

test("the report follows the saved Redux locale", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "persist:stockroom-session",
      JSON.stringify({
        _persist: JSON.stringify({ rehydrated: true, version: 1 }),
        "settings/i18n/locale": JSON.stringify("pt-BR"),
        "settings/style/skin": JSON.stringify("default"),
      }),
    );
  });

  await page.goto("/report");
  await expect(page.getByRole("link", { name: "Relatório" })).toBeVisible();
  await expect(
    page.getByText("Taxas de referência do dólar", { exact: true }),
  ).toBeVisible();
});

test("Kraken trades update independently of the exchange-rate table", async ({
  page,
}) => {
  await page.routeWebSocket(KRAKEN_SOCKET, (socket) => {
    socket.onMessage(() => {
      socket.send(JSON.stringify(snapshot));
    });
  });
  await page.clock.install();
  await page.goto("/report");
  const rates = page.getByRole("table", { name: "USD reference rates" });
  const holdings = page.getByRole("table", { name: "Latest BTC/USD trades" });

  await expect(rates).toBeVisible();
  const table = await rates.elementHandle();

  await page.clock.fastForward(TRADE_BATCH_MS + 500);
  await expect(holdings.getByRole("row")).toHaveCount(2);
  await expect(holdings.getByText("$91,234.50")).toBeVisible();
  expect(
    await rates.evaluate((node, original) => node === original, table),
  ).toBe(true);
});

test("Kraken reconnects after a dropped socket and renders new trades", async ({
  page,
}) => {
  const connections: WebSocketRoute[] = [];
  let subscriptions = 0;

  await page.routeWebSocket(KRAKEN_SOCKET, (socket) => {
    connections.push(socket);
    socket.onMessage(() => {
      subscriptions++;
      socket.send(JSON.stringify(snapshot));
    });
  });
  await page.clock.install();
  await page.goto("/report");

  const rates = page.getByRole("table", { name: "USD reference rates" });
  const trades = page.getByRole("table", { name: "Latest BTC/USD trades" });

  await expect(rates).toBeVisible();
  await expect.poll(() => subscriptions).toBe(1);
  await page.clock.fastForward(TRADE_BATCH_MS + 500);
  await expect(trades.getByText("$91,234.50")).toBeVisible();
  expect(connections).toHaveLength(1);
  await connections[0]?.close();
  await page.clock.runFor(RETRY_MS);
  await expect.poll(() => subscriptions).toBe(2);
  expect(connections).toHaveLength(2);

  const update = {
    channel: "trade",
    data: [
      {
        ...fixtureTrade,
        price: 92_000,
        timestamp: "2026-11-23T10:01:00Z",
        trade_id: 9,
      },
    ],
    type: "update",
  };

  connections[1]?.send(JSON.stringify(update));
  await page.clock.fastForward(TRADE_BATCH_MS + 500);
  await expect(trades.getByText("$92,000.00")).toBeVisible();
  await expect(rates).toBeVisible();
});

test("live trade eviction keeps surviving rows pinned to their DOM nodes", async ({
  page,
}) => {
  const trade = (id: number) => ({
    ord_type: "market",
    price: 90_000 + id,
    qty: 0.015,
    side: "buy",
    symbol: "BTC/USD",
    timestamp: `2026-11-23T10:00:0${id % 10}Z`,
    trade_id: id,
  });

  let sendBatch: ((ids: number[]) => void) | undefined;

  await page.routeWebSocket(KRAKEN_SOCKET, (socket) => {
    socket.onMessage(() => {
      socket.send(
        JSON.stringify({
          channel: "trade",
          data: [1, 2, 3, 4, 5, 6, 7, 8].map(trade),
          type: "snapshot",
        }),
      );
      sendBatch = (ids: number[]) => {
        socket.send(
          JSON.stringify({
            channel: "trade",
            data: ids.map(trade),
            type: "update",
          }),
        );
      };
    });
  });

  await page.goto("/report");
  const holdings = page.getByRole("table", { name: "Latest BTC/USD trades" });
  const bodyRows = holdings.locator("tbody tr");

  await expect(bodyRows).toHaveCount(8);

  const initialIds = await holdings.evaluate((table) => {
    const rows = Array.from(table.querySelectorAll("tbody tr"));

    rows.forEach((node, index) => {
      node.setAttribute("data-slot", String(index));
    });

    return rows.map((node) =>
      node.querySelector("data")?.getAttribute("value"),
    );
  });

  sendBatch?.([9]);
  await expect(holdings.getByText("$90,009.00")).toBeVisible();

  const { nextIds, sameNodes } = await holdings.evaluate((table) => {
    const rows = Array.from(table.querySelectorAll("tbody tr"));

    return {
      nextIds: rows.map((node) =>
        node.querySelector("data")?.getAttribute("value"),
      ),
      sameNodes: rows.map(
        (node, index) => node.getAttribute("data-slot") === String(index),
      ),
    };
  });

  expect(nextIds).toHaveLength(8);
  expect(sameNodes).toEqual(
    nextIds.map((id, index) => id === initialIds[index]),
  );
});

test.describe("document reset", () => {
  test.use({ javaScriptEnabled: false });

  test("applies before JavaScript runs", async ({ page }) => {
    await page.goto("/report");
    await expect(page.locator("html")).toHaveCSS("font-size", "15px");
    await expect(page.locator("body")).toHaveCSS("margin", "0px");
  });
});

test("report navigation keeps the same article mounted", async ({ page }) => {
  await page.goto("/report?source=test");

  const article = page.getByRole("article");

  await expect(article).toBeVisible();

  const original = await article.elementHandle();
  const date = article.locator("time").filter({ visible: true });
  await expect(date).toBeVisible();
  const firstRead = await date.getAttribute("datetime");

  await page.getByRole("link", { exact: true, name: "Report" }).click();
  await expect(page).toHaveURL(/\/report$/);
  await settle(page);
  await expect(article).toBeVisible();
  expect(await date.getAttribute("datetime")).toBe(firstRead);
  expect(
    await article.evaluate((node, previous) => node === previous, original),
  ).toBe(true);

  await page.goBack();
  await expect(page).toHaveURL(/\/report\?source=test$/);
  await settle(page);
  await expect(article).toBeVisible();
  expect(await date.getAttribute("datetime")).toBe(firstRead);
  expect(
    await article.evaluate((node, previous) => node === previous, original),
  ).toBe(true);
});
