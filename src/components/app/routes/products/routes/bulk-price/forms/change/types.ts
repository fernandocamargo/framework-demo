import type { Rule } from "@/components/app/routes/products/routes/bulk-price/types";

export type Draft = {
  category: string;
  direction: Rule["direction"];
  percent: string;
  selected: string[];
};
