import type { Page, Route } from "@playwright/test";

export const revoke = (route: Route) =>
  route.fulfill({
    headers: {
      "set-cookie":
        "demoAccount=; Max-Age=0; Path=/api; HttpOnly; SameSite=Lax",
    },
    json: {},
  });

export const respond = async (route: Route) => {
  const url = new URL(route.request().url());
  const delay = Number(url.searchParams.get("delay") ?? 0);
  await new Promise((resolve) => {
    setTimeout(resolve, delay);
  });

  if (!url.pathname.includes("/http/")) return route.fallback();

  const status = Number(url.pathname.split("/").at(-1));

  return route.fulfill({
    json: { message: `The server answered ${status}.` },
    status,
  });
};

export const mockFaults = async (page: Page) => {
  await page.route("**/api/auth/logout", revoke);
  await page.route("**/api/**", respond);
};
