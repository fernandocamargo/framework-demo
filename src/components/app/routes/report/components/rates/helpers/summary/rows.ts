import type { Row } from "@/components/app/routes/report/components/rates/types";
import type { Rate } from "@/services/exchange-rates/types";

export const earlier = (first: Rate, second: Rate) =>
  first.date < second.date ? first : second;

export const later = (first: Rate, second: Rate) =>
  first.date > second.date ? first : second;

export const value = ({ rate }: Rate) => rate;

export const summarize = ([code, observations]: [string, Rate[]]) => {
  const first = observations.reduce(earlier);
  const last = observations.reduce(later);
  const values = observations.map(value);

  return {
    change: last.rate / first.rate - 1,
    code,
    high: Math.max(...values),
    low: Math.min(...values),
    rate: last.rate,
  };
};

export const compare = (first: Row, second: Row) =>
  first.code.localeCompare(second.code);

export const moved = ({ change }: Row) => change !== 0;

export const compareMoves = (first: Row, second: Row) =>
  Math.abs(second.change) - Math.abs(first.change);
