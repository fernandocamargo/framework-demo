import { test as base, expect } from "@playwright/test";
import type { Page, Route } from "@playwright/test";

import { mockProducts } from "./fixtures/products.ts";
import { API_URL, mockSession, open, read } from "./fixtures/session.ts";
import { choose } from "./fixtures/settings.ts";

export const prepare = async (
  { page }: { page: Page },
  use: (page: Page) => Promise<void>,
) => {
  await mockProducts(page);
  await page.goto("/products");
  await open(page);
  await expect(
    account(page).getByRole("button", { name: "Sign in as Emily (admin)" }),
  ).toBeVisible();
  await use(page);
};

export const account = (page: Page) =>
  page.getByRole("region", { name: "Account" });

export const enter = async (page: Page) => {
  await open(page);

  return account(page)
    .getByRole("button", { name: "Sign in as Emily (admin)" })
    .click();
};

export const refuse = (route: Route) =>
  route.fulfill({ json: { message: "Expired." }, status: 401 });

export const refresh = (requests: string[], route: Route) => {
  requests.push("refresh");

  return route.fulfill({
    headers: {
      "set-cookie": "demoRenewed=true; Path=/api; HttpOnly; SameSite=Lax",
    },
    json: {},
  });
};

export const expire = (requests: string[], repeats: boolean, route: Route) => {
  requests.push("profile");

  return requests.length === 1 || repeats ? refuse(route) : read(route);
};

export const test = base.extend({ page: prepare });

test("a sign-in shows the person and the picture", async ({ page }) => {
  await enter(page);
  await expect(account(page).getByText("Emily Johnson")).toBeVisible();
  await expect(account(page).locator('img[itemprop="image"]')).toBeVisible();
  await expect(
    account(page).getByRole("button", { name: "Sign out" }),
  ).toBeVisible();
});

base(
  "sign-in verifies once, sign-out skips profile reads, and restoration reads once",
  async ({ baseURL, page }) => {
    if (!baseURL) throw new Error("The session test needs a base URL.");

    let profileReads = 0;

    await mockProducts(page);
    await mockSession(page);
    await page.route(`${API_URL}/auth/me`, async (route) => {
      profileReads += 1;

      return read(route);
    });
    await page.goto("/products");
    await open(page);
    await expect(
      account(page).getByRole("button", { name: "Sign in as Emily (admin)" }),
    ).toBeVisible();
    expect(profileReads).toBe(1);

    profileReads = 0;
    await account(page)
      .getByRole("button", { name: "Sign in as Emily (admin)" })
      .click();
    await expect(account(page).getByText("Emily Johnson")).toBeVisible();
    await expect.poll(() => profileReads).toBe(2);

    await account(page).getByRole("button", { name: "Sign out" }).click();
    await expect(
      account(page).getByRole("button", { name: "Sign in as Emily (admin)" }),
    ).toBeVisible();
    expect(profileReads).toBe(2);

    profileReads = 0;
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await page
      .context()
      .addCookies([{ name: "demoAccount", url: baseURL, value: "emilys" }]);
    await page.reload();
    await open(page);
    await expect(account(page).getByText("Emily Johnson")).toBeVisible();
    expect(profileReads).toBe(1);
  },
);

base("a 401 brings one refresh and one repeat", async ({ baseURL, page }) => {
  const requests: string[] = [];

  if (!baseURL) throw new Error("The session test needs a base URL.");

  await mockProducts(page);
  await page
    .context()
    .addCookies([{ name: "demoAccount", url: baseURL, value: "emilys" }]);
  await page.route(
    `${API_URL}/auth/me`,
    expire.bind(undefined, requests, false),
  );
  await page.route(
    `${API_URL}/auth/refresh`,
    refresh.bind(undefined, requests),
  );
  await page.goto("/products");
  await open(page);
  await expect(account(page).getByText("Emily Johnson")).toBeVisible();
  await expect
    .poll(requests.indexOf.bind(requests, "refresh"))
    .toBeGreaterThan(0);
  await expect
    .poll(readAfterRefresh.bind(undefined, requests))
    .toContain("profile");
  expect(requests.filter(isRefresh)).toHaveLength(1);
});

export const isRefresh = (request: string) => request === "refresh";

export const readAfterRefresh = (requests: string[]) =>
  requests.slice(requests.indexOf("refresh") + 1);

base("a second 401 leaves a guest", async ({ page }) => {
  const requests: string[] = [];
  await mockProducts(page);
  await page.route(
    `${API_URL}/auth/me`,
    expire.bind(undefined, requests, true),
  );
  await page.route(
    `${API_URL}/auth/refresh`,
    refresh.bind(undefined, requests),
  );
  await page.goto("/products");
  await open(page);
  await enter(page);
  await expect(
    account(page).getByRole("button", { name: "Sign in as Emily (admin)" }),
  ).toBeEnabled();
  await expect(account(page).getByText("Emily Johnson")).toHaveCount(0);
  await expect(page.getByText(/Sign-in cookies are unavailable/)).toBeVisible();
  await expect
    .poll(requests.indexOf.bind(requests, "refresh"))
    .toBeGreaterThan(0);
  await expect
    .poll(readAfterRefresh.bind(undefined, requests))
    .toContain("profile");
});

test("a refused sign-in shows a message and can recover", async ({ page }) => {
  await mockSession(page, true);
  await enter(page);
  await expect(page.getByText(/Sign-in was refused/)).toBeVisible();
  await expect(
    account(page).getByRole("button", { name: "Sign in as Emily (admin)" }),
  ).toBeEnabled();
  await mockSession(page);
  await enter(page);
  await expect(account(page).getByText("Emily Johnson")).toBeVisible();
});

test("a sign-out leaves a guest after a reload", async ({ page }) => {
  await enter(page);
  await account(page).getByRole("button", { name: "Sign out" }).click();
  await expect(
    account(page).getByRole("button", { name: "Sign in as Emily (admin)" }),
  ).toBeVisible();
  await page.reload();
  await open(page);
  await expect(
    account(page).getByRole("button", { name: "Sign in as Emily (admin)" }),
  ).toBeVisible();
});

test("blocked cookies show a translated message and retain a guest", async ({
  page,
}) => {
  await choose(page, "pt-BR", "default");
  await open(page);
  await mockSession(page, false, true);
  await page
    .getByRole("button", { name: "Entrar como Emily (administradora)" })
    .click();
  await expect(
    page.getByText(/Os cookies de acesso estão indisponíveis/),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Entrar como Emily (administradora)" }),
  ).toBeEnabled();
});

export const submitCredentials = async (
  page: Page,
  password = "emilyspass",
) => {
  await account(page).getByLabel("Username", { exact: true }).fill("emilys");
  await account(page).getByLabel("Password", { exact: true }).fill(password);
  await account(page)
    .getByRole("form", { name: "Sign in to your account" })
    .getByRole("button", { exact: true, name: "Sign in" })
    .click();
};

export const verifyFormSignIn = async ({ page }: { page: Page }) => {
  await submitCredentials(page);
  await expect(account(page).getByText("Emily Johnson")).toBeVisible();
};

export const recordLogin = (requests: string[], route: Route) => {
  requests.push(route.request().url());

  return route.fulfill({ json: {}, status: 500 });
};

export const verifyEmptyForm = async ({ page }: { page: Page }) => {
  const requests: string[] = [];
  await page.route(
    `${API_URL}/auth/login`,
    recordLogin.bind(undefined, requests),
  );
  await account(page)
    .getByRole("form", { name: "Sign in to your account" })
    .getByRole("button", { exact: true, name: "Sign in" })
    .click();
  await expect(account(page).locator("label + span[id]")).toHaveCount(2);
  await expect(account(page).getByRole("alert")).toHaveCount(0);
  await expect(
    account(page).getByText(/^Enter your (username|password)\.$/),
  ).toHaveCount(2);
  await expect(
    account(page).getByLabel("Username", { exact: true }),
  ).toBeFocused();
  await expect(
    account(page).getByLabel("Username", { exact: true }),
  ).toHaveAttribute("aria-invalid", "true");
  await expect(
    account(page).getByLabel("Username", { exact: true }),
  ).toHaveAccessibleDescription("Enter your username.");
  await choose(page, "pt-BR", "default");
  await open(page);
  // Closing the popover unmounts the form so stale validation errors do not persist.
  await expect(
    page
      .getByRole("form", { name: "Entre na sua conta" })
      .locator("label + span[id]"),
  ).toHaveCount(0);
  await page
    .getByRole("form", { name: "Entre na sua conta" })
    .getByRole("button", { exact: true, name: "Entrar" })
    .click();
  await expect(
    page.getByText(/^(Informe seu nome de usuário\.|Informe sua senha\.)$/),
  ).toHaveCount(2);
  expect(requests).toEqual([]);
};

export const verifyRefusedForm = async ({ page }: { page: Page }) => {
  await submitCredentials(page, "refused-password");
  await expect(account(page).getByRole("form").getByRole("alert")).toHaveText(
    "Sign-in was refused. Try again.",
  );
  await expect(
    page.getByRole("region", { name: "Errors" }).getByRole("alert"),
  ).toHaveCount(0);
  await expect(
    account(page).getByLabel("Username", { exact: true }),
  ).toHaveValue("emilys");
  await expect(
    account(page).getByLabel("Password", { exact: true }),
  ).toHaveValue("refused-password");
  await expect(
    account(page)
      .getByRole("form", { name: "Sign in to your account" })
      .getByRole("button", { exact: true, name: "Sign in" }),
  ).toBeEnabled();
};

test("a valid form signs Emily in", verifyFormSignIn);

test(
  "an empty form shows translated errors without a request",
  verifyEmptyForm,
);

test("a refused form keeps its credentials", verifyRefusedForm);

export const hold = (held: Route[], route: Route) => {
  held.push(route);
};

export const countHeld = (held: Route[]) => held.length;

export const verifyPendingFocus = async (page: Page, label: string) => {
  const held: Route[] = [];

  await page.route(`${API_URL}/auth/login`, hold.bind(undefined, held));
  await account(page).getByLabel("Username", { exact: true }).fill("emilys");
  await account(page)
    .getByLabel("Password", { exact: true })
    .fill("emilyspass");

  const button = account(page).locator("#account").getByRole("button", {
    exact: true,
    name: label,
  });

  await button.focus();
  await button.press("Enter");
  await expect(button).toHaveAttribute("data-pending", "true");
  await expect(button).toBeFocused();
  await button.press("Enter");
  await expect.poll(countHeld.bind(undefined, held)).toBe(1);
  const [request] = held;

  if (!request) throw new Error("The sign-in request was not held");

  await request.fulfill({ json: { message: "Refused." }, status: 400 });
  await expect(page.getByText(/Sign-in was refused/)).toBeVisible();
  await expect(button).not.toHaveAttribute("data-pending");
  await expect(button).toBeFocused();
  expect(held).toHaveLength(1);
};

export const verifySubmitFocus = ({ page }: { page: Page }) =>
  verifyPendingFocus(page, "Sign in");

test(
  "the submit keeps keyboard focus during and after a refused sign-in",
  verifySubmitFocus,
);

export const verifyAdminFocus = ({ page }: { page: Page }) =>
  verifyPendingFocus(page, "Sign in as Emily (admin)");

test(
  "the admin button keeps keyboard focus during and after a refused sign-in",
  verifyAdminFocus,
);

export const verifyModeratorFocus = ({ page }: { page: Page }) =>
  verifyPendingFocus(page, "Sign in as Olivia (moderator)");

test(
  "the moderator button keeps keyboard focus during and after a refused sign-in",
  verifyModeratorFocus,
);

export const verifyUserFocus = ({ page }: { page: Page }) =>
  verifyPendingFocus(page, "Sign in as Avery (user)");

test(
  "the user button keeps keyboard focus during and after a refused sign-in",
  verifyUserFocus,
);

export const verifyInlineRetry = async ({ page }: { page: Page }) => {
  await submitCredentials(page, "refused-password");

  const form = account(page).getByRole("form", {
    name: "Sign in to your account",
  });

  await expect(form.getByRole("alert")).toHaveText(
    "Sign-in was refused. Try again.",
  );
  await expect(
    page.getByRole("region", { name: "Errors" }).getByRole("alert"),
  ).toHaveCount(0);
  await submitCredentials(page);
  await expect(account(page).getByText("Emily Johnson")).toBeVisible();
  await expect(form).toHaveCount(0);
  await expect(account(page).getByRole("alert")).toHaveCount(0);
  await expect(
    page.getByRole("region", { name: "Errors" }).getByRole("alert"),
  ).toHaveCount(0);
};

test(
  "a refused form shows one notice and a successful retry clears it",
  verifyInlineRetry,
);
