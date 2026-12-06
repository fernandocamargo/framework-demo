import { BASE } from "@/services/exchange-rates/constants";
import type { Rate } from "@/services/exchange-rates/types";

export const isRate = (value: unknown): value is Rate =>
  value !== null &&
  typeof value === "object" &&
  "base" in value &&
  value.base === BASE &&
  "date" in value &&
  typeof value.date === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
  Number.isFinite(Date.parse(value.date)) &&
  "quote" in value &&
  typeof value.quote === "string" &&
  /^[A-Z]{3}$/.test(value.quote) &&
  "rate" in value &&
  typeof value.rate === "number" &&
  Number.isFinite(value.rate) &&
  value.rate > 0;

export const isSeries = (value: unknown): value is Rate[] =>
  Array.isArray(value) && value.every(isRate);
