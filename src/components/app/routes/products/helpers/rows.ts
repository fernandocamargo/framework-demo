import { createElement } from "react";

import ProductRow from "@/components/app/routes/products/components/product-row";
import type { Product } from "@/services/products/types";

export const create = (query: string, product: Product) =>
  createElement(ProductRow, { key: product.id, product, query });
