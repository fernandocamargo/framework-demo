import type { describe } from "./components/rates/helpers/quotes";

export type Quote = ReturnType<typeof describe>;

export type Row = {
  change: number;
  code: string;
  high: number;
  low: number;
  name: string;
  rate: number;
};
