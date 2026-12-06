import type { Product } from "@/clients/dummyjson/types";

export const identify = (identifier: string, value: { id: number }) =>
  String(value.id) === identifier;

export const matches = (category: string, text: string, product: Product) =>
  (!category || product.category === category) &&
  (!text || product.title.toLowerCase().includes(text.toLowerCase()));

export const compare = (
  key: string,
  order: string,
  first: Product,
  second: Product,
) => {
  const difference =
    key === "title"
      ? first.title.localeCompare(second.title)
      : key === "rating"
        ? first.rating - second.rating
        : key === "stock"
          ? first.stock - second.stock
          : first.price - second.price;

  return order === "desc" ? -difference : difference;
};
