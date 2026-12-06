import { createElement } from "react";

import type schema from "@/components/app/routes/products/routes/bulk-price/forms/change/schema";
import { change } from "@/components/app/routes/products/routes/bulk-price/rule";
import type {
  Result,
  Values,
} from "@/components/app/routes/products/routes/bulk-price/types";
import { formatMoney } from "@/components/app/routes/stock/helpers/format";
import type { Category, Listed } from "@/services/products/types";
import type { Field, Intl } from "framework";

import { failed, select } from "./flow";

export const renderCategory = ({ name, slug }: Category) =>
  createElement("option", { key: slug, value: slug }, name);

export const renderSelection = (
  field: Field<(typeof schema)["Encoded"], "selected", (typeof schema)["Type"]>,
  item: Listed,
) =>
  createElement(
    "label",
    { key: item.id },
    createElement("input", {
      type: "checkbox",
      value: String(item.id),
      ...field.form.register(field.name),
    }),
    item.title,
  );

export const renderPreview = (
  formatNumber: Intl["formatNumber"],
  values: Values,
  item: Listed,
) =>
  createElement(
    "tr",
    { key: item.id },
    createElement("th", { scope: "row" }, item.title),
    createElement("td", null, formatMoney(formatNumber, item.price)),
    createElement(
      "td",
      null,
      createElement(
        "strong",
        null,
        formatMoney(formatNumber, change(item.price, values)),
      ),
    ),
  );

export const renderResult = (
  formatNumber: Intl["formatNumber"],
  result: Result,
) =>
  createElement(
    "li",
    { key: result.id },
    `${result.title}: ${formatMoney(formatNumber, result.from)} → ${formatMoney(formatNumber, result.to)}`,
    result.error && createElement("p", { role: "alert" }, result.error),
  );

export const choose = (items: Listed[], values: Values) =>
  items.filter(select.bind(undefined, values.selected));

export const exceeds = (limit: null | number, values: Values) =>
  limit !== null && values.percent > limit;

export const count = (results: Result[]) => results.length;

export const countFailures = (results: Result[]) =>
  results.filter(failed).length;

export const readProblem = (
  problems: Record<string, string>,
  problem: string,
) => problems[problem];

export const renderCategories = (categories: Category[]) =>
  categories.map(renderCategory);

export const describeRule = (
  format: (values: { direction: string; percent: number }) => string,
  values: Values,
) => format({ direction: values.direction, percent: values.percent });
