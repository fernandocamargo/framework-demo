import type schema from "@/components/app/routes/products/routes/bulk-price/forms/change/schema";
import type { Listed } from "@/services/products/types";
import type { Field } from "framework";

import type { diagnose } from "./rule";

export type Rule = { direction: "decrease" | "increase"; percent: number };

export type Result = {
  error: null | string;
  from: number;
  id: number;
  title: string;
  to: number;
};

export type Context = {
  error: string;
  items: Listed[];
  problem: ReturnType<typeof diagnose>;
  queue: Listed[];
  results: Result[];
  values: Values;
};

export type Approval = { allowed: boolean; priceChange: null | number };

export type Events = {
  apply: Approval & { largeChangeAt: number };
  back: object;
  category: { category: string };
  close: object;
  confirm: Approval;
  invalid: object;
  next: object;
  preview: { values: Values };
  retry: object;
  retryFailed: Approval;
};

export type Form = Field<
  (typeof schema)["Encoded"],
  "selected",
  (typeof schema)["Type"]
>["form"];

export type Values = Rule & { category: string; selected: readonly string[] };
