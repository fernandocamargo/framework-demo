import { test as base, expect } from "@playwright/test";
import type { Page, Request, Route } from "@playwright/test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import {
  BASE_URL,
  EVENTS_PATH,
  SOCKET_URL,
} from "../src/clients/emsc/constants.ts";
import LOCALES from "../src/store/slices/settings/i18n/locale/options.ts";
import MODES from "../src/store/slices/settings/style/mode/options.ts";
import SKINS from "../src/store/slices/settings/style/skin/options.ts";
import { mockOrders } from "./fixtures/orders.ts";
import { mockProducts } from "./fixtures/products.ts";
import { mockReport } from "./fixtures/report.ts";
import { enter, open as openAccount } from "./fixtures/session.ts";
import { choose } from "./fixtures/settings.ts";
import { mockStock } from "./fixtures/stock.ts";
import { mockTrams } from "./fixtures/trams.ts";

// Every skin and mode combination is selected in both languages.
export const describe = (
  skin: (typeof SKINS)[number],
  mode: (typeof MODES)[number],
  locale: (typeof LOCALES)[number],
) => ({
  locale,
  mode,
  report: locale === "pt-BR" ? "Relatório" : "Report",
  skin,
});

export const create = (skin: (typeof SKINS)[number]) =>
  MODES.flatMap((mode) =>
    [...LOCALES].reverse().map(describe.bind(undefined, skin, mode)),
  );

export const PARTS = [...SKINS.slice(1), SKINS[0]].map(create);
export const CHOICES = PARTS.flat();

export const ROUTES = [
  { name: "the report", path: "/report" },
  { name: "the maps", path: "/observatory" },
  { name: "the stock", path: "/stock" },
  { name: "the products", path: "/products" },
  { name: "the orders", path: "/orders" },
] as const;

export const isSkin = (file: string) =>
  /\/style\/skins\/[^/]+\/index\.ts$/u.test(file);

export const locate = (file: string) =>
  `components/${file.replace(/\/style\/skins\/[^/]+\/index\.ts$/u, "")}`;

export const FOLDERS = new Set(
  readdirSync("src/components", { encoding: "utf8", recursive: true })
    .filter(isSkin)
    .map(locate),
);

export const readSheets = (elements: HTMLStyleElement[]) =>
  elements.map((element) => ({
    content: element.textContent,
    hasRules: Boolean(element.sheet?.cssRules.length),
    skin: element.dataset.skin,
  }));

export const verifySheets = async (page: Page, skin: string) => {
  const mounted = await page
    .locator("[class]")
    .evaluateAll((elements) => [
      ...new Set(elements.flatMap((element) => Array.from(element.classList))),
    ]);

  for (const folder of mounted) {
    if (!FOLDERS.has(folder)) continue;

    const available = existsSync(`src/${folder}/style/skins/${skin}/index.ts`);
    const selected = available ? skin : "default";

    if (!existsSync(`src/${folder}/style/skins/${selected}/index.ts`)) continue;

    const sheets = page.locator(
      `head style[data-component="${folder}"][data-skin][media="all"]`,
    );

    const escaped = folder
      .replaceAll("/", String.raw`\/`)
      .replaceAll(":", String.raw`\:`);

    const expected = available
      ? {
          content: expect.stringContaining(escaped),
          hasRules: true,
          skin: selected,
        }
      : { skin: selected };

    await expect
      .poll(() => sheets.evaluateAll(readSheets), { message: folder })
      .toEqual([expect.objectContaining(expected)]);
  }
};

export async function mockObservatory(page: Page) {
  await mockTrams(page);
  await page.routeWebSocket(SOCKET_URL, () => {});
  await page.route(
    (url) => url.origin === BASE_URL && url.pathname === EVENTS_PATH,
    (route) =>
      route.fulfill({
        headers: { "access-control-allow-origin": "*" },
        json: { features: [] },
      }),
  );
}

// Firefox can issue an image request that it never reports as finished or failed. There the watch
// leaves images to the document; the other engines report them.
export const hold = (
  engine: string,
  pending: Set<Request>,
  request: Request,
) => {
  if (engine !== "firefox" || request.resourceType() !== "image")
    pending.add(request);
};

export const watchRequests = async (
  { browserName, page }: { browserName: string; page: Page },
  provide: (pending: Set<Request>) => Promise<void>,
) => {
  const pending = new Set<Request>();

  page.on("request", hold.bind(undefined, browserName, pending));
  page.on("requestfinished", pending.delete.bind(pending));
  page.on("requestfailed", pending.delete.bind(pending));
  await provide(pending);
};

export const test = base.extend<{ pending: Set<Request> }>({
  pending: watchRequests,
});

// Asking for `pending` here starts the watch before the first request of each test.
test.beforeEach(async ({ page, pending: _pending }) => {
  await mockReport(page);
  await mockObservatory(page);
  await mockStock(page);
  await mockProducts(page);
  await mockOrders(page);
  await page.goto("/report");
  await enter(page);
});

export const checkNavigation = async ({ page }: { page: Page }) => {
  await page.goto("/report");
  const navigation = page.getByRole("navigation");

  for (const name of ["Report", "Maps", "Stock", "Products", "Orders"]) {
    const link = navigation.getByRole("link", { exact: true, name });

    await link.click();
    await expect(link).toHaveAttribute("aria-current", "page");
    await expect(navigation.locator('a[aria-current="page"]')).toHaveCount(1);
  }
};

// WebKit, as Safari, moves to links with Option+Tab: Tab alone skips them.
export const chooseLinkKey = (browserName: string) =>
  browserName === "webkit" ? "Alt+Tab" : "Tab";

export const checkSkip = async ({
  browserName,
  page,
}: {
  browserName: string;
  page: Page;
}) => {
  await page.goto("/report");
  const main = page.getByRole("main");
  const skip = page.getByRole("banner").getByRole("link").first();

  await expect(skip).toHaveAttribute("href", "#main");
  await page.keyboard.press(chooseLinkKey(browserName));
  await expect(skip).toBeFocused();

  for (const choice of CHOICES) {
    await choose(page, choice.locale, choice.skin, choice.mode);
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: /^(Preferences|Preferências):/ }),
    ).toBeHidden();
    await expect(skip).toHaveText(
      choice.locale === "pt-BR"
        ? "Ir para o conteúdo principal"
        : "Skip to main content",
    );
    await expect(skip).toHaveCSS("clip-path", "inset(50%)");
    await skip.focus();
    await expect(skip).toHaveCSS("clip-path", "none");
    await expect(skip).toBeInViewport();
    await skip.press("Enter");
    await expect(main).toBeFocused();
    await expect(page).toHaveURL(/\/report#main$/);
  }
};

test("only the current page has aria-current in the header", checkNavigation);

test(
  "the first header link moves focus to main in each skin and language",
  checkSkip,
);

export const recordError = (errors: string[], error: Error) =>
  errors.push(error.message);

export const checkChoices = async (
  page: Page,
  route: (typeof ROUTES)[number],
  choices: typeof CHOICES,
) => {
  const errors: string[] = [];

  page.on("pageerror", recordError.bind(undefined, errors));
  await page.goto(route.path);
  await page.evaluate("window.__framework.idle()");

  for (const choice of choices) {
    await choose(page, choice.locale, choice.skin, choice.mode);
    await verifySheets(page, choice.skin);
    await expect(page.getByRole("main")).toHaveCSS("color-scheme", choice.mode);
    await expect(
      page.getByRole("group", {
        exact: true,
        name: choice.locale === "pt-BR" ? "Idioma" : "Language",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("group", {
        exact: true,
        name: choice.locale === "pt-BR" ? "Visual" : "Skin",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { exact: true, name: choice.report }),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: /^(Preferences|Preferências):/ }),
    ).toBeHidden();

    if (route.path === "/products" || route.path === "/orders") {
      const opener = page.getByRole("link", {
        exact: true,
        name:
          route.path === "/products"
            ? "Lamp A"
            : choice.locale === "pt-BR"
              ? "Pedido 1"
              : "Order 1",
      });

      await opener.focus();
      await opener.press("Enter");
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.evaluate("window.__framework.idle()");
      await verifySheets(page, choice.skin);
      await expect(page.getByRole("dialog")).toHaveCSS(
        "color-scheme",
        choice.mode,
      );
      await expect(page.getByRole("dialog")).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(opener).toBeFocused();
    }
  }

  expect(errors).toEqual([]);
};

for (const route of ROUTES)
  for (const [index, choices] of PARTS.entries())
    test(`${route.name}, part ${index + 1} of ${PARTS.length}`, async ({
      page,
    }) => checkChoices(page, route, choices));

// A failure shows the nearest error layer, its folder's or its parents', up to
// the app's, which the framework provides. Skins load on demand when selected and stay cached.
// With the server gone, a route never opened (and its lazy error layer) cannot be fetched, and
// the built-in fallback renders under the header: an error on screen, never a blank page.
test("a route that cannot be fetched shows an error layer, never a blank page", async ({
  page,
}) => {
  const server = { gone: false };

  await page.route(
    (url) => ["127.0.0.1", "localhost"].includes(url.hostname),
    (route) =>
      server.gone ? route.abort("connectionrefused") : route.fallback(),
  );
  await page.goto("/report");
  await expect(
    page.getByRole("heading", { name: "The dollar fell 4% against BRL" }),
  ).toBeVisible();
  await choose(page, "en-US", "default", "dark");
  await expect(page.getByRole("article")).toHaveCSS("color-scheme", "dark");
  await page.evaluate("window.__framework.idle()");
  server.gone = true;
  await page.getByRole("link", { exact: true, name: "Maps" }).click();
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(
    page
      .getByRole("main")
      .getByRole("alert")
      .filter({ has: page.getByRole("button", { name: "Try again" }) }),
  ).toContainText("Something went wrong.");
  await expect(
    page
      .getByRole("main")
      .getByRole("alert")
      .getByRole("button", { name: "Try again" }),
  ).toBeVisible();
});

export const isMapsModule = (file: string) =>
  file.endsWith(".js") &&
  readFileSync(path.resolve("dist/assets", file), "utf8").includes(
    "Seismic observatory",
  );

export const refuse = (route: Route) => route.abort("connectionrefused");

export const record = (requests: string[], asset: string, request: Request) => {
  if (new URL(request.url()).pathname === asset) requests.push(request.url());
};

export const verifyRecovery = async ({ page }: { page: Page }) => {
  const modules = readdirSync("dist/assets").filter(isMapsModule);

  expect(modules).toHaveLength(1);
  const asset = `/assets/${modules[0]}`;
  const pattern = `**${asset}`;
  const requests: string[] = [];

  page.on("request", record.bind(undefined, requests, asset));
  await page.route(pattern, refuse);
  await page.goto("/report");
  await expect(
    page.getByRole("heading", { name: "The dollar fell 4% against BRL" }),
  ).toBeVisible();
  await page.getByRole("link", { exact: true, name: "Maps" }).click();
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Live maps" })).toBeVisible();
  await expect(
    page
      .getByRole("alert")
      .filter({ has: page.getByRole("button", { name: "Try again" }) }),
  ).toContainText("The maps could not be loaded.");
  expect(requests).toHaveLength(1);

  await page.unroute(pattern, refuse);
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(
    page.getByRole("heading", { name: "Seismic observatory" }),
  ).toBeVisible();
  await expect(page.getByRole("banner")).toBeVisible();
  expect(requests).toHaveLength(2);
};

test(
  "a failed Maps chunk recovers under the header with a second request",
  verifyRecovery,
);

export const measure = () => ({
  page: document.documentElement.scrollWidth,
  viewport: window.innerWidth,
});

export const checkWidth = async (page: Page) => {
  const { page: width, viewport } = await page.evaluate(measure);

  expect(width).toBeLessThanOrEqual(viewport);
};

export const checkMobile = async ({ page }: { page: Page }) => {
  await page.setViewportSize({ height: 844, width: 390 });
  await page.goto("/report");

  const navigation = page.getByRole("banner").getByRole("navigation");
  const more = navigation.getByRole("button", { exact: true, name: "More" });
  const footer = page.getByRole("contentinfo", { name: "Tools" });

  await expect(navigation).toHaveCSS("position", "fixed");
  await expect(footer).toBeHidden();
  await more.click();
  await expect(footer).toBeVisible();
  await expect(
    footer.getByRole("button", { name: "Preferences: en-US · default" }),
  ).toBeVisible();
  await footer.getByRole("button", { name: "Close tools" }).click();
  await expect(footer).toBeHidden();
};

export const visibleImagesLoaded = () =>
  Array.from(document.images).every(
    (image) =>
      image.loading === "lazy" ||
      image.getClientRects().length === 0 ||
      image.complete,
  );

export const accountPictureLoaded = () =>
  document.querySelector<HTMLImageElement>('[itemprop="image"]')?.complete;

export const listPending = (pending: Set<Request>) =>
  Array.from(pending, (request) => request.url());

// WebKit cancels what a page still loads when the test leaves it, and the page that is going away
// reports each cancel as an error. Leave only a page with nothing in flight.
export const leave = async (
  page: Page,
  path: string,
  pending: Set<Request>,
) => {
  await page.evaluate("window.__framework.idle()");
  // The account read can start after the page reports idle. Wait for the picture it brings.
  await page.waitForFunction(accountPictureLoaded);
  await page.waitForFunction(visibleImagesLoaded);
  await expect.poll(listPending.bind(undefined, pending)).toEqual([]);
  await page.goto(path);
};

export const checkSkinWidth = async (
  page: Page,
  skin: (typeof SKINS)[number],
  width: number,
  pending: Set<Request>,
) => {
  const errors: string[] = [];

  if (skin === "atelier" || skin === "monolith") {
    page.on("pageerror", recordError.bind(undefined, errors));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
  }

  await page.setViewportSize({ height: 844, width });
  await leave(page, "/report", pending);
  await choose(page, "en-US", skin);

  for (const route of ROUTES) {
    await leave(page, route.path, pending);
    await page.evaluate("window.__framework.idle()");
    await page.waitForFunction(visibleImagesLoaded);
    await checkWidth(page);

    if (route.path === "/products" || route.path === "/orders") {
      await page
        .getByRole("link", {
          exact: true,
          name: route.path === "/products" ? "Lamp A" : "Order 1",
        })
        .click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.evaluate("window.__framework.idle()");
      await page.waitForFunction(visibleImagesLoaded);
      await checkWidth(page);
      await page.keyboard.press("Escape");
    }
  }

  expect(errors).toEqual([]);
};

export const PREPAINT_BG = {
  atelier: { dark: "rgb(14, 13, 12)", light: "rgb(244, 241, 235)" },
  monolith: { dark: "rgb(10, 11, 13)", light: "rgb(242, 241, 237)" },
  saas: { dark: "rgb(11, 15, 23)", light: "rgb(248, 250, 252)" },
} as const;

export const checkPrepaint = async (
  page: Page,
  skin: (typeof SKINS)[number],
) => {
  await page.goto("/observatory");
  await choose(page, "en-US", skin, "dark");
  await page.keyboard.press("Escape");
  const document = page.locator("html");
  const root = page.locator('[class~="components/root"]');

  await expect(root).toHaveAttribute("data-mode", "dark");
  await expect(document).toHaveCSS("color-scheme", "dark");

  await page.route("**/*.js", (route) => route.abort());
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(root).toHaveCount(0);
  await expect(document).toHaveCSS("color-scheme", "dark");

  if (skin === "default") {
    await expect(document).toHaveCSS("--root-hue", "232");
    await expect(document).toHaveCSS(
      "background-color",
      "oklch(0.165 0.018 232)",
    );
  } else {
    await expect(document).toHaveCSS(
      "background-color",
      PREPAINT_BG[skin].dark,
    );
  }

  await page.unroute("**/*.js");
  await page.reload();
  await expect(root).toHaveAttribute("data-mode", "dark");
  await choose(page, "en-US", skin, "light");
  await page.keyboard.press("Escape");
  await page.getByRole("link", { exact: true, name: "Report" }).click();
  await expect(document).toHaveCSS("color-scheme", "light");

  if (skin === "default") await expect(document).toHaveCSS("--root-hue", "62");

  if (skin !== "default") {
    await page.route("**/*.js", (route) => route.abort());
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(root).toHaveCount(0);
    await expect(document).toHaveCSS("color-scheme", "light");
    await expect(document).toHaveCSS(
      "background-color",
      PREPAINT_BG[skin].light,
    );
  }
};

export const seedLegacySkin = () => {
  localStorage.setItem(
    "persist:stockroom-session",
    JSON.stringify({
      _persist: JSON.stringify({ rehydrated: true, version: 1 }),
      "settings/i18n/locale": JSON.stringify("pt-BR"),
      "settings/style/skin": JSON.stringify("dark"),
    }),
  );
};

test("a saved dark skin opens in Default dark mode and keeps its language", async ({
  page,
}) => {
  await page.addInitScript(seedLegacySkin);
  await page.goto("/report");
  await expect(page.locator('[class~="components/root"]')).toHaveAttribute(
    "data-mode",
    "dark",
  );
  expect(
    await page.locator("#framework-prepaint-style").textContent(),
  ).toContain("color-scheme:dark");
  await expect(
    page.getByRole("button", { name: "Preferências: pt-BR · default" }),
  ).toBeVisible();
});

test("a phone shows the tab bar and opens the tools as a sheet", checkMobile);

for (const skin of SKINS)
  test(`reloading paints the ${skin} canvas in the stored mode before mount`, ({
    page,
  }) => checkPrepaint(page, skin));

for (const skin of SKINS) {
  for (const width of skin === "atelier" || skin === "monolith"
    ? [390, 320]
    : [390])
    test(`the ${skin} skin contains every page and both dialogs at ${width} pixels`, async ({
      page,
      pending,
    }) => checkSkinWidth(page, skin, width, pending));
}

for (const skin of ["saas", "atelier", "monolith"] as const)
  test(`${skin} switches modes and adapts the shell without browser errors`, async ({
    page,
  }) => {
    const errors: string[] = [];

    page.on("pageerror", recordError.bind(undefined, errors));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.setViewportSize({ height: 900, width: 1280 });
    await page.goto("/report");

    const header = page.getByRole("banner");
    const navigation = header.getByRole("navigation");
    const main = page.getByRole("main");

    for (const mode of MODES) {
      await choose(page, "en-US", skin, mode);
      await page.keyboard.press("Escape");
      await expect(main).toHaveCSS("color-scheme", mode);

      if (skin === "atelier") {
        const dock = page.getByRole("contentinfo", { name: "Tools" });
        await expect(header).toHaveCSS("backdrop-filter", "blur(14px)");
        await expect(navigation).toHaveCSS("display", "flex");
        await expect(dock).toHaveCSS("position", "fixed");
        await expect(dock).toHaveCSS("bottom", "20px");
        await expect(dock).toHaveCSS("backdrop-filter", "blur(16px)");

        const box = await dock.boundingBox();

        if (!box) throw new Error("Could not measure the command dock");

        expect(box.width).toBeLessThan(1280);
        expect(box.x + box.width / 2).toBeCloseTo(640, 0);
      } else if (skin === "monolith") {
        const dock = page.getByRole("contentinfo", { name: "Tools" });
        await expect(navigation).toHaveCSS("display", "flex");
        await expect(dock).toHaveCSS("position", "fixed");
        await expect(dock).toHaveCSS("bottom", "16px");
        await expect(dock).toHaveCSS("right", "16px");
        await expect(dock).toHaveCSS("border-radius", "0px");
        await expect(dock).toHaveCSS("box-shadow", "none");

        const box = await dock.boundingBox();

        if (!box) throw new Error("Could not measure the utility dock");

        expect(box.width).toBeLessThan(1280);
        expect(box.x + box.width).toBeCloseTo(1264, 0);
      } else {
        await expect(header).toHaveCSS("width", "232px");
        await expect(navigation).toHaveCSS("display", "grid");
      }

      await expect(header).toHaveCSS("position", "sticky");
      await checkWidth(page);
    }

    await openAccount(page);
    await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
    await verifySheets(page, skin);
    await page.keyboard.press("Escape");

    for (const name of ["Command palette", "Feature flags", "Network lab"]) {
      await page.getByRole("button", { exact: true, name }).click();

      const tool = page.getByRole(
        name === "Network lab" ? "complementary" : "dialog",
        { exact: true, name },
      );

      await expect(tool).toBeVisible();
      await verifySheets(page, skin);
      await tool.getByRole("button", { name: /^Close/ }).click();
      await expect(tool).toBeHidden();
    }

    for (const width of [1023, 390, 320]) {
      await page.setViewportSize({ height: 844, width });
      await expect(navigation).toHaveCSS("position", "fixed");
      await checkWidth(page);
    }

    await choose(page, "pt-BR", skin, "light");
    await expect(main).toHaveCSS("color-scheme", "light");
    await checkWidth(page);
    expect(errors).toEqual([]);
  });

test("SaaS styles a toast from a refused stock write", async ({ page }) => {
  await mockProducts(page, Promise.resolve(), true);
  await page.goto("/products?q=lamp");
  await choose(page, "en-US", "saas", "dark");
  await page.keyboard.press("Escape");

  const row = page.getByRole("listitem").filter({ hasText: "Lamp A" });
  await row.getByRole("button", { name: "Add one to stock" }).click();

  const toast = page.getByRole("alert").filter({
    hasText: "The stock count was not saved. Try again.",
  });

  await expect(toast).toBeVisible();
  await expect(toast.locator("..")).toHaveCSS("border-radius", "12px");
});
