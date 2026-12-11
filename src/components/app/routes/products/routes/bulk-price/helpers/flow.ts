import {
  change,
  diagnose,
} from "@/components/app/routes/products/routes/bulk-price/rule";
import type {
  Context,
  Form,
  Result,
  Values,
} from "@/components/app/routes/products/routes/bulk-price/types";
import { isRecord } from "@/helpers/message";
import { isProduct } from "@/services/products/helpers/validation";
import type { Listed } from "@/services/products/types";
import type { StateEvent } from "framework";

export const identify = (item: Listed) => String(item.id);

export const select = (selected: readonly string[], item: Listed) =>
  selected.includes(String(item.id));

export const failed = (result: Result) => result.error !== null;

export const saved = (result: Result) => result.error === null;

export const isSame = (id: number, result: Result) => id === result.id;

export const matches = (results: Result[], item: Listed) =>
  results.some(isSame.bind(undefined, item.id));

export const hasQueue = (queue: Listed[]) => queue.length > 0;

export const hasFailures = (results: Result[]) => results.some(failed);

export const hasSelection = (form: Form) =>
  form.getValues("selected").length > 0;

export const canPreview = (items: Listed[], values?: Values) =>
  Boolean(
    values &&
    diagnose(values) === null &&
    items.some(select.bind(undefined, values.selected)),
  );

export const diagnoseForm = (form: Form) =>
  diagnose({
    direction: form.getValues("direction"),
    percent: Number(form.getValues("percent")),
  });

export const readItems = ({ output: value }: StateEvent) => {
  if (
    !isRecord(value) ||
    !("items" in value) ||
    !Array.isArray(value.items) ||
    !value.items.every(isProduct)
  )
    throw new Error("Missing product search answer.");

  return value.items;
};

export const selectAll = (form: Form, event: StateEvent) => {
  const items = readItems(event);
  form.setValue("selected", items.map(identify));

  return { error: "", items };
};

export const prepare = (items: Listed[], values: Values) => ({
  queue: items.filter(select.bind(undefined, values.selected)),
  results: [],
});

export const retry = (items: Listed[], results: Result[]) => ({
  queue: items.filter(matches.bind(undefined, results.filter(failed))),
  results: results.filter(saved),
});

export const record = (context: Context, error: null | string) => {
  const item = context.queue[0];

  if (!item) throw new Error("Missing queued product.");

  return {
    queue: context.queue.slice(1),
    results: [
      ...context.results,
      {
        error,
        from: item.price,
        id: item.id,
        title: item.title,
        to: change(item.price, context.values),
      },
    ],
  };
};

export const write = (context: Context) => {
  const item = context.queue[0];

  if (!item) throw new Error("Missing queued product.");

  return { id: item.id, price: change(item.price, context.values) };
};

export const read = (
  form: Form,
  event: { readonly category?: string; readonly type: string },
) => ({
  category:
    event.type === "category" && event.category !== undefined
      ? event.category
      : form.getValues("category"),
  order: "asc" as const,
  page: 1,
  q: "",
  sort: "title" as const,
});

export const permits = (
  values: Values,
  allowed: boolean,
  priceChange: null | number,
) =>
  Boolean(
    allowed &&
    diagnose(values) === null &&
    (priceChange === null || values.percent <= priceChange),
  );

export const exceeds = (values: Values, limit: number) =>
  values.percent > limit;
