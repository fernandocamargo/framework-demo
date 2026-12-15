import { expect, test } from "@playwright/test";
import type { Page, Route } from "@playwright/test";

import { populated } from "../src/components/app/components/lab/components/panel/components/sentry/components/issues/mocks.ts";
import { mockFaults } from "./fixtures/lab.ts";
import { mockOrders } from "./fixtures/orders.ts";
import { mockProducts } from "./fixtures/products.ts";
import { enter } from "./fixtures/session.ts";
import { mockSession } from "./fixtures/session.ts";
import { choose } from "./fixtures/settings.ts";
import { mockStock } from "./fixtures/stock.ts";

export const open = async (page: Page) => {
  await mockProducts(page);
  await mockSession(page);
  await mockFaults(page);
  await page.goto("/products");
  await expect(page.getByRole("list", { name: "Products" })).toBeVisible();
  await page.getByRole("button", { exact: true, name: "Network lab" }).click();

  return page.getByRole("complementary", { name: "Network lab" });
};

export const install = () => {
  const button = document.createElement("button");
  button.textContent = "Throw from a handler";

  // The browser receives this function without its module bindings.
  function fail() {
    throw new Error("Pipeline handler proof");
  }

  button.addEventListener("click", fail);
  document.body.append(button);
};

export const reject = () => {
  void Promise.reject(new Error("Pipeline promise proof"));
};

export async function verifyRead({ page }: { page: Page }) {
  const panel = await open(page);
  await panel.getByRole("radio", { exact: true, name: "500" }).check();
  await panel.getByRole("button", { name: "Close the network lab" }).click();
  await page.getByRole("searchbox", { name: "Search products" }).fill("lamp");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(
    page.getByRole("alert").getByRole("button", { name: "Try again" }),
  ).toBeVisible();
  await page
    .getByRole("button", { exact: true, name: "Network lab, 1 fault on" })
    .click();
  await expect(
    panel.getByRole("list", { name: "The API client's latest requests" }),
  ).toContainText("[read]");
}

export async function verifyHandler({ page }: { page: Page }) {
  const panel = await open(page);
  await page.evaluate(install);
  await page.getByRole("button", { name: "Throw from a handler" }).click();
  await expect(
    panel.getByRole("list", { name: "The API client's latest requests" }),
  ).toContainText("[handler] app: Pipeline handler proof");
}

export async function verifyPromise({ page }: { page: Page }) {
  const panel = await open(page);
  await page.evaluate(reject);
  await expect(
    panel.getByRole("list", { name: "The API client's latest requests" }),
  ).toContainText("[promise] app: Pipeline promise proof");
}

export const acceptSentry = (route: Route) =>
  route.fulfill({ json: { id: "e2e-test-event" }, status: 200 });

export const serveSnapshot = (route: Route) =>
  route.fulfill({ json: populated });

export const serveHtml = (route: Route) =>
  route.fulfill({ body: "<!doctype html>", contentType: "text/html" });

export async function verifySnapshot({ page }: { page: Page }) {
  await page.route("**/sentry-snapshot.json", serveSnapshot);
  const panel = await open(page);
  await panel.getByRole("tab", { exact: true, name: "Sentry" }).click();

  const issues = panel.getByRole("region", {
    name: "Recent production issues",
  });

  const issue = issues.getByRole("link", { name: /STOCKROOM-1/ });
  await expect(issue).toHaveAttribute(
    "href",
    "https://everything-dies.sentry.io/issues/123/",
  );
  await expect(issues).toContainText("12 events");
  await expect(issues).toContainText("GET /products");
}

export async function verifySentryTab({ page }: { page: Page }) {
  await page.route("**/ingest*.sentry.io/**", acceptSentry);
  await page.route("**/sentry-snapshot.json", serveHtml);
  const panel = await open(page);
  await panel.getByRole("tab", { exact: true, name: "Sentry" }).click();
  const sentry = panel.getByRole("region", { name: "Sentry error pipeline" });
  await expect(sentry).toBeVisible();
  await expect(sentry).toContainText(
    "Issue snapshots populate on GitHub Pages builds.",
  );

  await sentry.getByRole("button", { name: "Handler error" }).click();

  await sentry.getByRole("button", { name: "Read error" }).click();
  await expect(sentry.getByRole("alert")).toContainText("Read boundary caught");
  await sentry.getByRole("button", { name: "Reset probe" }).click();
  await expect(sentry.getByRole("alert")).toHaveCount(0);

  await sentry.getByRole("button", { name: "Render boundary" }).click();
  await expect(sentry.getByRole("alert")).toContainText(
    "Render boundary caught",
  );
  await sentry.getByRole("button", { name: "Reset probe" }).click();
  await expect(sentry.getByRole("alert")).toHaveCount(0);

  await panel.getByRole("tab", { exact: true, name: "API client" }).click();

  const log = panel.getByRole("list", {
    name: "The API client's latest requests",
  });

  await expect(log).toContainText(
    "[handler] components/app/components/lab/components/panel/components/sentry#handlers.probeHandler: Sentry handler-surface probe from Network lab",
  );
  await expect(log).toContainText(
    "[read] components/app/components/lab/components/panel/components/sentry/components/read-probe#async: Sentry read-surface probe from Network lab",
  );
  await expect(log).toContainText(
    "[render] components/app/components/lab/components/panel/components/sentry/components/render-probe#boundary: Sentry render-boundary probe from Network lab",
  );
}

test("a failing read reaches the lab log", verifyRead);

test("a throwing handler reaches the lab log", verifyHandler);

test("an unhandled rejection reaches the lab log", verifyPromise);

test(
  "the Sentry tab displays production issues from the build snapshot",
  verifySnapshot,
);

test("the Sentry tab triggers the failure pipeline", verifySentryTab);

export const refuse = (route: Route) =>
  route.fulfill({ json: {}, status: 500 });

export const verifyUnknown = async ({ page }: { page: Page }) => {
  await mockSession(page);
  await page.goto("/orders/nope/nested");
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(
    page
      .getByRole("main")
      .getByRole("heading", { level: 2, name: "This page does not exist." }),
  ).toBeVisible();
  await expect(page.getByRole("main")).toContainText("/orders/nope/nested");
  await expect(
    page.getByRole("main").getByRole("link", { name: "Go to Products" }),
  ).toHaveAttribute("href", "/products");
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.locator('[class~="components/root"]')).toHaveCSS(
    "--hue",
    "92",
  );
  await expect(page.getByText("Unexpected Application Error!")).toHaveCount(0);
};

export const verifyPermission = async ({ page }: { page: Page }) => {
  await mockSession(page);
  await page.route("**/api/auth/me", refuse);
  await page.goto("/orders");
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(
    page.getByRole("main").getByRole("button", { name: "Try again" }),
  ).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.locator("pre")).toHaveCount(0);
  await expect(page.getByText("Unexpected Application Error!")).toHaveCount(0);
};

export const verifyAccountFrame = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  await mockSession(page);
  await page.route("**/api/auth/me", refuse);
  await page.goto("/products/1");
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(
    page.getByRole("main").getByRole("button", { name: "Try again" }),
  ).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.getByText("Unexpected Application Error!")).toHaveCount(0);
};

test("P-001: an unknown address keeps the frame", verifyUnknown);

test("P-002: a failed permission read stays inside main", verifyPermission);

test(
  "P-003: a failed account read keeps the Products frame",
  verifyAccountFrame,
);

export const verifyOrdersStatement = async ({ page }: { page: Page }) => {
  await mockOrders(page);
  await page.goto("/orders");
  await enter(page);
  await page.route("**/api/carts?*", refuse);
  await page.route("**/api/users?*", refuse);
  await page.reload();
  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", { name: "The orders could not be read." }),
  ).toBeVisible();
  await expect(main.getByRole("alert")).toHaveCount(1);
  await expect(main.getByRole("button", { name: "Try again" })).toHaveCount(1);
  await expect(main).toContainText("Check your connection, then try again.");
  await expect(main).not.toContainText("500");
};

export const verifyStockStatement = async ({ page }: { page: Page }) => {
  await mockStock(page);
  await page.route("**/api/products?*", refuse);
  await page.goto("/stock");
  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", { exact: true, name: "Stock" }),
  ).toBeVisible();
  await expect(
    main.getByRole("heading", { name: "The stock could not be read." }),
  ).toBeVisible();
  await choose(page, "pt-BR", "default", "dark");
  await expect(
    main.getByRole("heading", { exact: true, name: "Estoque" }),
  ).toBeVisible();
  await expect(
    main.getByRole("heading", { name: "Não foi possível ler o estoque." }),
  ).toBeVisible();
  await expect(main).toContainText("Verifique sua conexão e tente novamente.");
};

export const verifyStockWrite = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  await mockSession(page);
  await page.goto("/products");
  await enter(page);
  await page.route("**/api/products/1", refuse);
  await page
    .getByRole("listitem")
    .filter({ hasText: "Lamp A" })
    .getByRole("button", { name: "Add one to stock" })
    .click();
  const notice = page.getByRole("region", { name: "Errors" });
  await expect(notice).toContainText(
    "The stock count was not saved. Try again.",
  );
  await expect(notice).not.toContainText("500");
  await notice.getByRole("button", { name: "Dismiss notification" }).click();
  await expect(notice.getByRole("alertdialog")).toHaveCount(0);

  await choose(page, "pt-BR", "default", "light");
  await page.keyboard.press("Escape");
  await page
    .getByRole("listitem")
    .filter({ hasText: "Lamp A" })
    .getByRole("button", { name: "Adicionar uma unidade ao estoque" })
    .click();
  const translated = page.getByRole("region", { name: "Erros" });
  await expect(translated).toBeVisible();
  await translated
    .getByRole("button", { name: "Dispensar notificação" })
    .click();
  await expect(translated.getByRole("alertdialog")).toHaveCount(0);
};

test(
  "P-004: Orders merges failed sections into one statement",
  verifyOrdersStatement,
);

test(
  "P-006: a failed stock write explains recovery without transport details",
  verifyStockWrite,
);

test(
  "P-008: failed Stock keeps its title and translated statement",
  verifyStockStatement,
);

export const verifyInlineRead = async ({ page }: { page: Page }) => {
  await mockProducts(page);
  await mockSession(page);
  await page.route("**/api/products?*", refuse);
  await page.goto("/products");
  await expect(
    page
      .getByRole("main")
      .getByRole("heading", { name: "The catalogue could not be read." }),
  ).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Errors" }).getByRole("alertdialog"),
  ).toHaveCount(0);
};

test("P-005: a page read statement raises no toast", verifyInlineRead);

export const verifyAccountHeight = async ({ page }: { page: Page }) => {
  await page.setViewportSize({ height: 900, width: 1440 });
  await mockStock(page);
  await page.route("**/api/auth/me", refuse);
  await page.goto("/stock");
  const header = page.getByRole("banner");
  const account = header.getByRole("alert", { name: "Account" });
  await expect(
    account.getByRole("button", { name: "Account unavailable" }),
  ).toBeVisible();
  await expect(
    account.getByRole("button", { exact: true, name: "Retry" }),
  ).toBeVisible();
  await expect(header).toHaveCSS("height", "48px");
  await choose(page, "en-US", "default", "dark");
  await expect(header).toHaveCSS("height", "48px");
  await account.getByRole("button", { name: "Account unavailable" }).click();
  await expect(
    account.getByText("The account could not be read. Retry to read it again."),
  ).toBeVisible();
  await account.getByRole("button", { name: "Close account" }).click();
  await page.unroute("**/api/auth/me", refuse);
  await account.getByRole("button", { exact: true, name: "Retry" }).click();
  await expect(
    header.getByRole("button", { exact: true, name: "Sign in" }),
  ).toBeVisible();
  await expect(header).toHaveCSS("height", "48px");
};

test(
  "P-007: the failed account keeps the title block height and recovers",
  verifyAccountHeight,
);
