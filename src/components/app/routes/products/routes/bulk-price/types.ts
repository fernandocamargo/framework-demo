import type schema from "@/components/app/routes/products/routes/bulk-price/forms/change/schema";
import type { Listed } from "@/services/products/types";
import type { Field, Intl, Message } from "framework";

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

export type StepItem = {
  current: boolean;
  label: string;
  step: number;
};

export type StepsProps = {
  items: readonly StepItem[];
  step: Message<"components/app/routes/products/routes/bulk-price/step">;
};

export type PreviewSectionProps = {
  after: string;
  allowed: boolean;
  apply: () => void;
  applyKey: string;
  applyLabel: Message<"components/app/routes/products/routes/bulk-price/preview/apply">;
  back: () => void;
  backLabel: string;
  confirmingLargeChange: boolean;
  formatNumber: Intl["formatNumber"];
  now: string;
  over: Message<"components/app/routes/products/routes/bulk-price/limits/over">;
  overLimit: boolean;
  preview: Listed[];
  priceChange: null | number;
  product: string;
  ruleText: Message<"components/app/routes/products/routes/bulk-price/rule/text">;
  values: Values;
};

export type ExecutionSectionProps = {
  allowed: boolean;
  applying: boolean;
  close: () => void;
  done: string;
  formatNumber: Intl["formatNumber"];
  progressLabel: string;
  queued: number;
  results: Result[];
  retryFailed: () => void;
  retryFailedLabel: Message<"components/app/routes/products/routes/bulk-price/retryFailed">;
  summary: boolean;
  summaryLabel: Message<"components/app/routes/products/routes/bulk-price/summary">;
};
