import { createElement } from "react";

import Figure from "@/components/app/routes/stock/components/figure";
import Product from "@/components/app/routes/stock/components/product";
import Row from "@/components/app/routes/stock/components/row";
import type { Report } from "@/components/app/routes/stock/types";
import type { Message } from "framework";

export const createFigure = (
  labels: Record<string, string>,
  figure: Report["figures"][number],
) => createElement(Figure, { ...figure, label: labels[figure.key] });

export const createRow = (row: Report["rows"][number]) =>
  createElement(Row, row);

export const createProduct = (
  stock: Message<"components/app/routes/stock/stock">,
  product: Report["shortest"][number],
) =>
  createElement(Product, {
    ...product,
    key: product.id,
    label: stock({ count: product.stock, level: product.level }),
  });
