import { PAGE_SIZE } from "@/services/products/constants";
import type { Page, Product, Query } from "@/services/products/types";

export const matches = (text: string, product: Product) =>
  `${product.title} ${product.description}`
    .toLowerCase()
    .includes(text.toLowerCase());

export const paginate = (
  page: number,
  items: Product[],
  total: number,
): Page => ({
  items,
  page,
  pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
  total,
});

/** DummyJSON cannot combine its category and text filters. */
export const filter = ({ page, q }: Query, products: Product[]): Page => {
  const found = products.filter(matches.bind(undefined, q));
  const skip = (page - 1) * PAGE_SIZE;

  return paginate(page, found.slice(skip, skip + PAGE_SIZE), found.length);
};
