import type { NavigateOptions, To } from "react-router";

import { detailedCarts, users } from "@/clients/dummyjson/fixtures";
import { dismiss } from "@/components/app/components/modal/helpers/navigation";
import { detail } from "@/services/orders/helpers/join";
import type { Detailed, Order } from "@/services/orders/types";
import { intlOf, make } from "framework/testing";

import read from "./components/detail/async";
import { describe, format } from "./helpers/lines";

export async function checkRead() {
  const get = vi.fn<(id: number) => Promise<Detailed>>();
  const list = vi.fn<() => Promise<Order[]>>();
  const signal = new AbortController().signal;

  await make(read, {
    params: { id: "12" },
    services: { orders: { get, list } },
    signal,
  });
  expect(get).toHaveBeenCalledExactlyOnceWith(12, signal);
}

export async function checkClose() {
  const navigate =
    vi.fn<(to: number | To, options?: NavigateOptions) => void>();

  const parameters = new URLSearchParams("region=TX&page=2&tag=one&tag=two");

  await dismiss(navigate, "/orders", parameters);
  expect(navigate).toHaveBeenCalledExactlyOnceWith(
    { pathname: "/orders", search: "region=TX&page=2&tag=one&tag=two" },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );
  expect(parameters.toString()).toBe("region=TX&page=2&tag=one&tag=two");

  await dismiss(navigate, "/orders", new URLSearchParams());
  expect(navigate).toHaveBeenLastCalledWith(
    { pathname: "/orders", search: "" },
    { flushSync: true, preventScrollReset: true, viewTransition: true },
  );
}

export function checkDetails() {
  const cart = detailedCarts.at(11);
  const customer = users.at(0);

  if (!cart || !customer)
    throw new Error("The dialog needs Order 12 and its customer.");

  const order = detail(cart, customer);

  expect(describe(order.customer.firstName, order.customer.lastName)).toBe(
    "Alex Reed",
  );

  const line = order.lines.at(0);

  if (!line) throw new Error("The dialog fixture needs an order line.");

  expect(format(intlOf().formatNumber, line)).toEqual({
    id: 1,
    quantity: 2,
    thumbnail: cart.products[0]?.thumbnail,
    title: "Lamp A",
    total: "$54.00",
  });

  const { formatNumber } = intlOf("pt-BR");

  expect(format(formatNumber, line).total).toContain("54,00");
}

test("the dialog reads the order named by the route parameter", checkRead);

test(
  "closing retains all search parameters and handles an empty search",
  checkClose,
);

test(
  "the admin dialog shows full customer names and formats totals in both locales",
  checkDetails,
);
