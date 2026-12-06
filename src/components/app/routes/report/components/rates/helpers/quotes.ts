import type { Row } from "@/components/app/routes/report/components/rates/types";
import type { Intl } from "framework";

export const gained = ({ change }: Row) => change > 0;

export const quote = (formatNumber: Intl["formatNumber"], value: number) => ({
  text: formatNumber(value, {
    maximumFractionDigits: 4,
    minimumFractionDigits: 4,
  }),
  value,
});

export const percent = (
  formatNumber: Intl["formatNumber"],
  value: number,
  signDisplay: "auto" | "exceptZero",
) =>
  formatNumber(value, {
    maximumFractionDigits: 2,
    signDisplay,
    style: "percent",
  });

export const describeMove = (
  formatNumber: Intl["formatNumber"],
  { change, code }: Row,
) => ({
  code,
  text: percent(formatNumber, change, "exceptZero"),
  value: change,
});

export const describe = (
  formatDisplayName: Intl["formatDisplayName"],
  formatNumber: Intl["formatNumber"],
  { change, code, high, low, rate }: Row,
) => ({
  change: { text: percent(formatNumber, change, "exceptZero"), value: change },
  code,
  high: quote(formatNumber, high),
  low: quote(formatNumber, low),
  name: formatDisplayName(code, { type: "currency" }) ?? code,
  rate: quote(formatNumber, rate),
});
