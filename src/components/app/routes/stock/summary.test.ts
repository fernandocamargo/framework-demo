// The report's arithmetic, on a small list made by hand: what each figure counts, and the order.

import type { Listed } from "@/services/products/types";

import {
  byCategory,
  lead,
  readCategory,
  readTitle,
  shortest,
  totals,
} from "./summary";

export const create = (id: number, fields: Partial<Listed>): Listed => ({
  category: "desks",
  id,
  price: 10,
  stock: 20,
  title: `Product ${id}`,
  ...fields,
});

export const list = [
  create(1, { category: "lighting", price: 30, stock: 0, title: "Lamp A" }),
  create(2, { category: "lighting", price: 50, stock: 4, title: "Lamp B" }),
  create(3, { category: "lighting", price: 40, stock: 100, title: "Lamp C" }),
  create(4, { category: "desks", price: 200, stock: 2, title: "Desk" }),
  create(5, { category: "audio", price: 5, stock: 5, title: "Cable" }),
];

export function checkTotals() {
  expect(totals(list)).toEqual({
    low: 3,
    out: 1,
    products: 5,
    units: 111,
    value: 4625,
  });
  expect(totals([])).toEqual({
    low: 0,
    out: 0,
    products: 0,
    units: 0,
    value: 0,
  });
}

export function checkCategory() {
  const [top] = byCategory(list);
  expect(top).toEqual({
    category: "lighting",
    high: 50,
    low: 1,
    lowest: 30,
    out: 1,
    products: 3,
    units: 104,
    value: 4200,
  });
}

export function checkOrder() {
  expect(byCategory(list).map(readCategory)).toEqual([
    "lighting",
    "desks",
    "audio",
  ]);
}

export function checkShortest() {
  expect(shortest(list).map(readTitle)).toEqual([
    "Lamp A",
    "Desk",
    "Lamp B",
    "Cable",
    "Lamp C",
  ]);
  const many = Array.from({ length: 14 }, createMany);
  expect(shortest(many)).toHaveLength(10);
  expect(shortest(many)[0]).toMatchObject({ id: 1, stock: 0 });
}

export function checkOut() {
  expect(lead(byCategory(list), totals(list).out)).toEqual({
    count: 1,
    kind: "out",
  });
}

export function checkLow() {
  const low = [
    create(1, { category: "audio", stock: 2 }),
    create(2, { category: "desks", stock: 1 }),
    create(3, { category: "desks", stock: 3 }),
    create(4, { category: "lighting", stock: 50 }),
  ];

  expect(lead(byCategory(low), totals(low).out)).toEqual({
    category: "desks",
    count: 2,
    kind: "low",
  });
}

export function checkTie() {
  const tied = [
    create(1, { category: "audio", price: 10, stock: 1 }),
    create(2, { category: "desks", price: 100, stock: 1 }),
  ];

  expect(lead(byCategory(tied), totals(tied).out)).toEqual({
    category: "desks",
    count: 1,
    kind: "low",
  });
}

export function checkCalm() {
  expect(lead(byCategory([create(1, { stock: 6 })]), 0)).toEqual({
    kind: "calm",
  });
  expect(lead([], 0)).toEqual({ kind: "calm" });
}

export const createMany = (_value: undefined, index: number) =>
  create(index + 1, { stock: index });

test(
  "the totals count units, value, out and low, where low is at most five units",
  checkTotals,
);

test(
  "a category row sums its own products and their price range",
  checkCategory,
);

test("categories are ordered by value, most valuable first", checkOrder);

test(
  "the shortest are the least stocked, ties by title, and no more than ten",
  checkShortest,
);

test("anything out of stock leads the headline, counted", checkOut);

test("with nothing out, the category with most low products leads", checkLow);

test("a tie between categories goes to the more valuable one", checkTie);

test("with nothing out or low, the headline is calm", checkCalm);
