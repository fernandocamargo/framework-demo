import { LOW_STOCK } from "@/components/app/constants";
import type { Listed } from "@/services/products/types";

import type { CategoryRow, Lead, Totals } from "./types";

// The report's figures use the complete inventory. Low stock means one to five units.

export const SHORTEST = 10;

export const isOut = (product: Listed) => product.stock <= 0;

export const isLow = (product: Listed) =>
  product.stock > 0 && product.stock <= LOW_STOCK;

export const add = (total: number, number: number) => total + number;

export const sum = (numbers: number[]) => numbers.reduce(add, 0);

export const readValue = (product: Listed) => product.price * product.stock;

export const readStock = (product: Listed) => product.stock;

export const readPrice = (product: Listed) => product.price;

export const readCategory = (product: Pick<Listed, "category">) =>
  product.category;

export const readTitle = (product: Listed) => product.title;

export const worth = (products: Listed[]) =>
  Math.round(sum(products.map(readValue)) * 100) / 100;

export const totals = (products: Listed[]): Totals => ({
  low: products.filter(isLow).length,
  out: products.filter(isOut).length,
  products: products.length,
  units: sum(products.map(readStock)),
  value: worth(products),
});

export const matches = (category: string, product: Listed) =>
  product.category === category;

export const summarize = (
  products: Listed[],
  category: string,
): CategoryRow => {
  const items = products.filter(matches.bind(undefined, category));
  const prices = items.map(readPrice);

  return {
    category,
    high: Math.max(...prices),
    low: items.filter(isLow).length,
    lowest: Math.min(...prices),
    out: items.filter(isOut).length,
    products: items.length,
    units: sum(items.map(readStock)),
    value: worth(items),
  };
};

export const compareValue = (first: CategoryRow, second: CategoryRow) =>
  second.value - first.value || first.category.localeCompare(second.category);

/** One row per category, the most valuable first. */
export const byCategory = (products: Listed[]): CategoryRow[] =>
  [...new Set(products.map(readCategory))]
    .map(summarize.bind(undefined, products))
    .sort(compareValue);

export const compareStock = (first: Listed, second: Listed) =>
  first.stock - second.stock || first.title.localeCompare(second.title);

/** The products with the least stock, ties by title. */
export const shortest = (products: Listed[]): Listed[] =>
  [...products].sort(compareStock).slice(0, SHORTEST);

export const choose = (best: CategoryRow | null, row: CategoryRow) =>
  row.low > (best?.low ?? 0) ? row : best;

/** Anything out of stock leads, then the category with most low products. */
export const lead = (rows: CategoryRow[], out: number): Lead => {
  if (out > 0) return { count: out, kind: "out" };

  // Rows sort by value, so a tie favors the more valuable category.
  const top = rows.reduce<CategoryRow | null>(choose, null);

  return top
    ? { category: top.category, count: top.low, kind: "low" }
    : { kind: "calm" };
};
