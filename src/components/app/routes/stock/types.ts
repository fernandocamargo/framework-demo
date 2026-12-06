import type props from "@/components/app/routes/stock/props";

export type Totals = {
  low: number;
  out: number;
  products: number;
  units: number;
  value: number;
};

export type CategoryRow = {
  category: string;
  high: number;
  low: number;
  lowest: number;
  out: number;
  products: number;
  units: number;
  value: number;
};

export type Lead =
  | { category: string; count: number; kind: "low" }
  | { count: number; kind: "out" }
  | { kind: "calm" };

export type Report = ReturnType<typeof props>;
