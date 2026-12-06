import { products } from "@/clients/dummyjson/fixtures";
import type { Mocks } from "framework";

import type { Props } from "./types";

export const find = (index: number) => {
  const product = products[index];

  if (!product) throw new Error(`Missing product fixture ${index}.`);

  return product;
};

export default {
  longTitle: {
    product: {
      ...find(2),
      title:
        "A very long product title for a detailed catalogue item with extended descriptive text",
    },
  },
  lowStock: { product: find(1) },
  missingDetails: {
    product: {
      ...find(2),
      brand: undefined,
      category: "",
      rating: 0,
      thumbnail: "",
    },
  },
  outOfStock: { product: find(0) },
  typical: { product: find(2) },
} satisfies Mocks<Props>;
