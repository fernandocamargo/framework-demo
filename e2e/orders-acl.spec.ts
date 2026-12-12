import { test as base, expect } from "@playwright/test";
import type { Page, Request } from "@playwright/test";

import { mockOrders } from "./fixtures/orders.ts";
import { mockProducts } from "./fixtures/products.ts";
import { enter, open } from "./fixtures/session.ts";
import { choose } from "./fixtures/settings.ts";

export type Role = {
  allowed: boolean;
  dialog: boolean;
  name: string;
  person?: string;
};

export const GUEST: Role = { allowed: false, dialog: false, name: "guest" };

export const roles: Role[] = [
  GUEST,
  { allowed: false, dialog: false, name: "user", person: "Avery (user)" },
  {
    allowed: true,
    dialog: false,
    name: "moderator",
    person: "Olivia (moderator)",
  },
  { allowed: true, dialog: true, name: "admin", person: "Emily (admin)" },
];

/** Each role runs the same test, as Playwright's option fixture. */
export const test = base.extend<{ role: Role }>({
  role: [GUEST, { option: true }],
});

export const record = (requests: string[], request: Request) => {
  const { pathname } = new URL(request.url());

  if (/\/api\/(carts|users)(?:\/|$)/.test(pathname)) requests.push(pathname);
};

export const inspect = async ({ page, role }: { page: Page; role: Role }) => {
  await mockOrders(page);
  const requests: string[] = [];
  page.on("request", record.bind(undefined, requests));
  await page.goto("/orders");

  if (role.person) await enter(page, role.person);

  if (role.allowed) {
    await expect(
      page.getByRole("list", { name: "Orders by state" }),
    ).toBeVisible();
    await expect(
      page.getByRole("region", { name: "Order ledger" }),
    ).toBeVisible();
  } else {
    await expect(
      page.getByText(
        role.person
          ? "Your account cannot read orders. Ask an admin."
          : "You do not have permission to read orders.",
      ),
    ).toBeVisible();
    await expect(
      role.person
        ? page.getByRole("main").getByRole("link", { name: "Go to Products" })
        : page.getByRole("main").getByRole("button", { name: "Sign in" }),
    ).toBeVisible();
    await expect(
      page.getByRole("list", { name: "Orders by state" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("region", { name: "Order ledger" }),
    ).toHaveCount(0);
  }

  await expect(
    page.getByRole("link", { exact: true, name: "Orders" }),
  ).toBeVisible();

  if (!role.allowed) expect(requests).toEqual([]);
  requests.splice(0);
  await page.goto("/orders/12");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  if (role.dialog) {
    await expect(
      dialog.getByRole("heading", { name: "Order 12" }),
    ).toBeVisible();
    await expect(dialog.locator('[itemprop="streetAddress"]')).toBeVisible();
    await expect(dialog.locator('[itemprop="postalCode"]')).toBeVisible();
  } else {
    await expect(dialog).toContainText(
      "Only admins can read an order’s details.",
    );
    await expect(
      dialog.locator('[itemtype="https://schema.org/Order"]'),
    ).toHaveCount(0);
    expect(requests.filter(isDetail)).toEqual([]);

    if (!role.allowed) expect(requests).toEqual([]);
  }

  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(page).toHaveURL("/orders");
};

export const isDetail = (pathname: string) =>
  /\/(carts|users)\/\d+$/.test(pathname);

export const declare = (role: Role) => {
  test.use({ role });
  test(`${role.name} receives the Orders and dialog decisions`, inspect);
};

for (const role of roles)
  test.describe(role.name, declare.bind(undefined, role));

export const inspectMessages = async ({ page }: { page: Page }) => {
  await mockOrders(page);
  await page.goto("/orders");
  await choose(page, "pt-BR", "default");
  await expect(
    page.getByText("Você não tem permissão para ler pedidos."),
  ).toBeVisible();
  await page.goto("/orders/12");
  await expect(page.getByRole("dialog")).toContainText(
    "Somente administradores podem ler os detalhes de um pedido.",
  );
  await page.getByRole("button", { name: "Fechar" }).click();
};

test("refusal messages follow the selected language", inspectMessages);

export const inspectSignOut = async ({ page }: { page: Page }) => {
  await mockOrders(page);
  await page.goto("/orders");
  await enter(page);
  await expect(
    page.getByRole("region", { name: "Order ledger" }),
  ).toBeVisible();
  await open(page);
  await page
    .getByRole("region", { name: "Account" })
    .getByRole("button", { name: "Sign out" })
    .click();
  await expect(
    page.getByText("You do not have permission to read orders."),
  ).toBeVisible();
  await expect(page.getByRole("region", { name: "Order ledger" })).toHaveCount(
    0,
  );
};

test("sign-out refreshes the permission decision", inspectSignOut);

export const inspectLaterGuest = async ({ page }: { page: Page }) => {
  await mockOrders(page);
  await mockProducts(page);
  await page.goto("/orders");
  await enter(page);
  await expect(
    page.getByRole("region", { name: "Order ledger" }),
  ).toBeVisible();
  await page.getByRole("link", { exact: true, name: "Products" }).click();
  await expect(page.getByRole("list", { name: "Products" })).toBeVisible();
  await open(page);
  await page
    .getByRole("region", { name: "Account" })
    .getByRole("button", { name: "Sign out" })
    .click();
  await expect(
    page.getByRole("button", { name: "Sign in as Emily (admin)" }),
  ).toBeVisible();
  const requests: string[] = [];
  page.on("request", record.bind(undefined, requests));
  await page.getByRole("link", { exact: true, name: "Orders" }).click();
  await expect(
    page.getByText("You do not have permission to read orders."),
  ).toBeVisible();
  expect(requests).toEqual([]);
};

test(
  "a later guest cannot reuse an unmounted admin decision",
  inspectLaterGuest,
);
