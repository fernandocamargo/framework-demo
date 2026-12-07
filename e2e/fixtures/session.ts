import type { Page, Route } from "@playwright/test";

import {
  isCredentials,
  match,
  people,
} from "../../src/clients/dummyjson/auth.ts";
import { settle } from "./navigation.ts";

export const API_URL = "**/api";

export const read = async (route: Route) => {
  const username = (await readCookie("demoAccount", route)) ?? "";
  const person = people.find(match.bind(undefined, username));

  return route.fulfill(
    person ? { json: person } : { json: { message: "Guest." }, status: 401 },
  );
};

export const signIn = (refuses: boolean, blocked: boolean, route: Route) => {
  const body: unknown = route.request().postDataJSON();

  const person = isCredentials(body)
    ? people.find(match.bind(undefined, body.username))
    : undefined;

  if (
    refuses ||
    !person ||
    !isCredentials(body) ||
    body.password !== person.password
  )
    return route.fulfill({
      json: { message: "Invalid credentials." },
      status: 400,
    });

  return route.fulfill({
    headers: blocked
      ? {}
      : {
          "set-cookie": `demoAccount=${person.username}; Path=/api; HttpOnly; SameSite=Lax`,
        },
    json: {},
  });
};

export const refresh = async (route: Route) =>
  route.fulfill(
    (await readCookie("demoAccount", route))
      ? {
          headers: {
            "set-cookie": "demoRenewed=true; Path=/api; HttpOnly; SameSite=Lax",
          },
          json: {},
        }
      : { json: { message: "Guest." }, status: 401 },
  );

export const mockSession = async (
  page: Page,
  refuses = false,
  blocked = false,
) => {
  await page.route(`${API_URL}/auth/me`, read);
  await page.route(
    `${API_URL}/auth/login`,
    signIn.bind(undefined, refuses, blocked),
  );
  await page.route(`${API_URL}/auth/refresh`, refresh);
};

// WebKit omits cookies from intercepted headers, including allHeaders(). Scope the browser jar to the request URL.
export const readCookie = async (name: string, route: Route) => {
  const cookies = await route
    .request()
    .frame()
    .page()
    .context()
    .cookies(route.request().url());

  return cookies.find(matches.bind(undefined, name))?.value;
};

export const matches = (name: string, cookie: { name: string }) =>
  cookie.name === name;

export const open = async (page: Page) => {
  await settle(page);

  const account = page.getByRole("region", { name: /^(Account|Conta)$/ });
  const panel = account.locator("#account");

  if (!(await panel.locator(":scope:popover-open").count()))
    await account.locator(":scope > button[popovertarget]").click();
};

export const enter = async (page: Page, name = "Emily (admin)") => {
  await open(page);
  await page
    .getByRole("region", { name: "Account" })
    .getByRole("button", { name: `Sign in as ${name}` })
    .click();
  await page
    .getByRole("region", { name: "Account" })
    .getByRole("button", { name: "Sign out" })
    .waitFor();
  await page.keyboard.press("Escape");
  await page
    .getByRole("region", { name: "Account" })
    .locator("#account")
    .waitFor({ state: "hidden" });
};
