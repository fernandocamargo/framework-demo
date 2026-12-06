import type { Trade } from "@/services/trades/types";

export type Props = Omit<Trade, "id"> & {
  buy: string;
  sell: string;
};
