import { pagedCarts, users } from "@/clients/dummyjson/fixtures";
import { join } from "@/services/orders/helpers/join";
import { make } from "framework/testing";

import readLedger from "./components/ledger/async";
import { summarize } from "./components/ledger/helpers/paging";
import { format } from "./components/ledger/helpers/rows";
import readRegions from "./components/regions/async";
import { PLACES } from "./components/regions/helpers/grid";
import { change } from "./helpers/search";

export const orders = pagedCarts.flatMap(join.bind(undefined, users));

export const list = async () => orders;

export const refuse = () =>
  Promise.reject(new Error("This read does not request order details."));

export const identify = ({ id }: { id: number }) => id;

export const readCode = ([code]: [string, number, number]) => code;

export const readCount = (total: number, { orders }: { orders: number }) =>
  total + orders;

export const quote = (value: number) => `$${value.toFixed(2)}`;

export async function checkReads() {
  const services = { orders: { get: refuse, list } };
  const tiles = await make(readRegions, { services });

  const ledger = await make(readLedger, {
    search: { page: "2", region: "WA" },
    services,
  });

  expect(tiles).toHaveLength(51);
  expect(tiles.reduce(readCount, 0)).toBe(40);
  expect(new Set(PLACES.map(readCode)).size).toBe(51);
  expect(ledger).toMatchObject({
    count: 37,
    name: "Washington",
    page: 2,
    pages: 4,
    region: "WA",
  });
  expect(ledger.orders).toHaveLength(12);
  expect(summarize(orders, "TX", "2").orders.map(identify)).toEqual([
    12, 24, 36,
  ]);
}

export function checkPages() {
  for (const page of [
    undefined,
    "",
    "0",
    "-1",
    "1.5",
    "bad",
    "Infinity",
    "9007199254740992",
  ]) {
    expect(summarize(orders, "", page)).toMatchObject({
      count: 40,
      page: 1,
      pages: 4,
    });
  }

  expect(summarize(orders, "", "999")).toMatchObject({ page: 4, pages: 4 });
  expect(summarize(orders, "AK", "2")).toMatchObject({
    count: 0,
    name: "Alaska",
    orders: [],
    page: 1,
    pages: 1,
  });
  expect(summarize([], "", "1")).toMatchObject({
    count: 0,
    orders: [],
    page: 1,
    pages: 1,
  });
}

export function checkLinks() {
  const search = new URLSearchParams("page=2&region=TX&tag=one&tag=two");

  expect(change(search, "page", "3")).toBe(
    "/orders?page=3&region=TX&tag=one&tag=two",
  );
  expect(change(search, "region", "")).toBe("/orders?page=2&tag=one&tag=two");
  expect(search.toString()).toBe("page=2&region=TX&tag=one&tag=two");
  expect(change(new URLSearchParams("region=TX"), "region", "")).toBe(
    "/orders",
  );
}

export function checkRow() {
  const order = orders.at(11);

  if (!order) throw new Error("The paging fixture needs Order 12.");

  expect(format(quote, order)).toEqual({
    city: "Austin",
    customer: "Alex R.",
    id: 12,
    items: 1,
    price: { text: "$54.00", value: 54 },
    region: "TX",
  });
}

test("the map and ledger use separate reads with fixture orders", checkReads);

test(
  "paging validates input, clamps pages and handles empty regions",
  checkPages,
);

test(
  "order links change one search field and preserve repeated parameters",
  checkLinks,
);

test("order rows retain the masked customer and discounted total", checkRow);
