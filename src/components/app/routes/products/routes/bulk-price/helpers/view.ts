import { createElement, Fragment } from "react";
import { Button } from "react-aria-components";

import { formatMoney } from "@/components/app/helpers/format";
import Action from "@/components/app/routes/products/routes/bulk-price/components/action";
import type schema from "@/components/app/routes/products/routes/bulk-price/forms/change/schema";
import { change } from "@/components/app/routes/products/routes/bulk-price/rule";
import type {
  ExecutionSectionProps,
  PreviewSectionProps,
  Result,
  StepItem,
  StepsProps,
  Values,
} from "@/components/app/routes/products/routes/bulk-price/types";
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

export const statusOf = (
  allowed: boolean,
  applying: boolean,
  choosing: boolean,
  confirmingLargeChange: boolean,
  loadingProducts: boolean,
  previewing: boolean,
  summary: boolean,
  close: () => void,
) => ({
  busy: loadingProducts || applying,
  dismiss: allowed || applying ? close : undefined,
  executing: applying || summary,
  reviewing: previewing || confirmingLargeChange,
  selecting: choosing || loadingProducts,
});

export const count = (results: Result[]) => results.length;

export const countFailures = (results: Result[]) =>
  results.filter(failed).length;

export const readProblem = (
  problems: Record<string, string>,
  problem: string,
) => problems[problem];

export const renderCategories = (categories: Category[]) =>
  categories.map(renderCategory);

export const renderSelections = (
  items: Listed[],
  field: Parameters<typeof renderSelection>[0],
) =>
  items.length
    ? createElement(
        "div",
        null,
        items.map(renderSelection.bind(undefined, field)),
      )
    : null;

export const describeRule = (
  format: (values: { direction: string; percent: number }) => string,
  values: Values,
) => format({ direction: values.direction, percent: values.percent });

export const renderStep = (
  format: StepsProps["step"],
  total: number,
  { current, label, step }: StepItem,
) =>
  createElement(
    "li",
    {
      "aria-current": current ? "step" : undefined,
      "aria-label": format({ count: total, label, step }),
      key: step,
    },
    label,
  );

export const renderSteps = ({ items, step }: StepsProps) =>
  createElement(
    "ol",
    null,
    items.map(renderStep.bind(undefined, step, items.length)),
  );

export const renderPreviewSection = ({
  after,
  allowed,
  apply,
  applyKey,
  applyLabel,
  back,
  backLabel,
  confirmingLargeChange,
  formatNumber,
  now,
  over,
  overLimit,
  preview,
  priceChange,
  product,
  ruleText,
  values,
}: PreviewSectionProps) =>
  createElement(
    Fragment,
    null,
    createElement(
      "p",
      null,
      createElement("strong", null, describeRule(ruleText, values)),
    ),
    createElement(
      "table",
      null,
      createElement(
        "thead",
        null,
        createElement(
          "tr",
          null,
          createElement("th", { scope: "col" }, product),
          createElement("th", { scope: "col" }, now),
          createElement("th", { scope: "col" }, after),
        ),
      ),
      !!preview.length &&
        createElement(
          "tbody",
          null,
          preview.map(renderPreview.bind(undefined, formatNumber, values)),
        ),
    ),
    overLimit &&
      createElement("p", { role: "note" }, over({ limit: priceChange ?? 0 })),
    !confirmingLargeChange &&
      createElement(
        "footer",
        null,
        createElement(Button, { onPress: back }, backLabel),
        allowed &&
          createElement(Action, {
            enabled: !overLimit,
            label: applyLabel({ count: preview.length }),
            run: apply,
            shortcut: applyKey,
          }),
      ),
  );

export const renderExecutionSection = ({
  allowed,
  applying,
  close,
  done,
  formatNumber,
  progressLabel,
  queued,
  results,
  retryFailed,
  retryFailedLabel,
  summary,
  summaryLabel,
}: ExecutionSectionProps) => {
  const total = count(results);
  const failures = countFailures(results);

  return createElement(
    Fragment,
    null,
    applying &&
      createElement("progress", {
        "aria-label": progressLabel,
        max: total + queued,
        value: total,
      }),
    summary &&
      createElement(
        "output",
        null,
        summaryLabel({ changed: total - failures, failed: failures }),
      ),
    !!results.length &&
      createElement(
        "ul",
        null,
        results.map(renderResult.bind(undefined, formatNumber)),
      ),
    summary &&
      createElement(
        "footer",
        null,
        allowed &&
          failures > 0 &&
          createElement(
            Button,
            { onPress: retryFailed },
            retryFailedLabel({ count: failures }),
          ),
        createElement(Button, { onPress: close }, done),
      ),
  );
};

export const renderPlaceholderRows = () =>
  createElement(
    "div",
    { "aria-hidden": true, "data-placeholder-rows": "" },
    createElement("span", { "data-placeholder-bar": "" }),
    createElement("span", { "data-placeholder-bar": "" }),
    createElement("span", { "data-placeholder-bar": "" }),
    createElement("span", { "data-placeholder-bar": "" }),
    createElement("span", { "data-placeholder-bar": "" }),
  );
