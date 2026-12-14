import { CURRENCY, LOW_STOCK } from "@/components/app/constants";
import type { Intl } from "framework";

export const classify = (stock: number) =>
  stock <= 0 ? "out" : stock <= LOW_STOCK ? "low" : "in";

export const formatMoney = (
  formatNumber: Intl["formatNumber"],
  amount: number,
) => formatNumber(amount, { currency: CURRENCY, style: "currency" });
