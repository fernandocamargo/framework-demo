import { PAGE_SIZE } from "@/services/products/constants";
import type { Page, Product } from "@/services/products/types";

export const keep = (id: number, product: Product) => product.id !== id;

export const remove = (page: Page, id: number): Page => {
  const items = page.items.filter(keep.bind(undefined, id));
  const total = page.total - (page.items.length - items.length);

  return items.length === page.items.length
    ? page
    : {
        ...page,
        items,
        pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
        total,
      };
};
