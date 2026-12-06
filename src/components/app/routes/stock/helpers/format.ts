import type { CategoryRow } from "@/components/app/routes/stock/types";
import type { Category, Listed } from "@/services/products/types";
import type { Intl } from "framework";

export const LOW_STOCK = 5;
export const CURRENCY = "USD";

export const AVAILABILITY = {
  in: "https://schema.org/InStock",
  low: "https://schema.org/LimitedAvailability",
  out: "https://schema.org/OutOfStock",
};

export const classify = (stock: number) =>
  stock <= 0 ? "out" : stock <= LOW_STOCK ? "low" : "in";

export const formatMoney = (
  formatNumber: Intl["formatNumber"],
  amount: number,
) => formatNumber(amount, { currency: CURRENCY, style: "currency" });

export const matches = (slug: string, category: Category) =>
  category.slug === slug;

export const name = (categories: Category[], slug: string) =>
  categories.find(matches.bind(undefined, slug))?.name ?? slug;

export const readUnits = (row: CategoryRow) => row.units;

export const formatRow = (
  categories: Category[],
  formatNumber: Intl["formatNumber"],
  largest: number,
  row: CategoryRow,
) => ({
  highPrice: { text: formatMoney(formatNumber, row.high), value: row.high },
  href: `/products?${new URLSearchParams({ category: row.category })}`,
  key: row.category,
  lowPrice: { text: formatMoney(formatNumber, row.lowest), value: row.lowest },
  meter: { max: largest, value: row.units },
  name: name(categories, row.category),
  offers: { text: formatNumber(row.products), value: row.products },
  units: { text: formatNumber(row.units), value: row.units },
  value: formatMoney(formatNumber, row.value),
});

export const formatProduct = (product: Listed) => {
  const level = classify(product.stock);

  return {
    availability: AVAILABILITY[level],
    id: product.id,
    level,
    stock: product.stock,
    title: product.title,
  };
};
