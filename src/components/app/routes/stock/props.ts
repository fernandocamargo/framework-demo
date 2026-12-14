import { LOW_STOCK } from "@/components/app/constants";
import { formatMoney } from "@/components/app/helpers/format";

import { formatProduct, formatRow, name, readUnits } from "./helpers/format";
import { byCategory, lead, shortest, totals } from "./summary";

export default ({
  intl: { formatDate, formatNumber },
  routes: {
    data: { asOf, categories, products },
  },
}) => {
  const figures = totals(products);
  const rows = byCategory(products);
  const top = lead(rows, figures.out);
  const largest = Math.max(1, ...rows.map(readUnits));

  return {
    asOf,
    dated: formatDate(asOf, { dateStyle: "long", timeStyle: "short" }),
    deck: {
      kind: top.kind,
      low: figures.low,
      out: figures.out,
      units: figures.units,
      value: formatMoney(formatNumber, figures.value),
    },
    figures: [
      {
        key: "products",
        text: formatNumber(figures.products),
        value: figures.products,
      },
      { key: "units", text: formatNumber(figures.units), value: figures.units },
      {
        key: "value",
        text: formatMoney(formatNumber, figures.value),
        value: figures.value,
      },
      { key: "out", text: formatNumber(figures.out), value: figures.out },
      { key: "low", text: formatNumber(figures.low), value: figures.low },
    ],
    headline: {
      category: "category" in top ? name(categories, top.category) : "",
      count: "count" in top ? top.count : 0,
      kind: top.kind,
      limit: LOW_STOCK,
    },
    rows: rows.map(
      formatRow.bind(undefined, categories, formatNumber, largest),
    ),
    shortest: shortest(products).map(formatProduct),
  };
};
