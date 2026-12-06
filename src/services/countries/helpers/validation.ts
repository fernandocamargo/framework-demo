import type { Directory, Place } from "@/services/countries/types";

export const isCurrency = (value: unknown): value is string =>
  value === "" || (typeof value === "string" && /^[A-Z]{3}$/.test(value));

export const isPlace = (value: unknown): value is Place =>
  value !== null &&
  typeof value === "object" &&
  "code" in value &&
  typeof value.code === "string" &&
  /^[A-Z]{2}$/.test(value.code) &&
  "name" in value &&
  typeof value.name === "string" &&
  "currencies" in value &&
  Array.isArray(value.currencies) &&
  value.currencies.every(isCurrency);

export const isDirectory = (value: unknown): value is Directory =>
  value !== null &&
  typeof value === "object" &&
  !("errors" in value) &&
  "data" in value &&
  value.data !== null &&
  typeof value.data === "object" &&
  "countries" in value.data &&
  Array.isArray(value.data.countries) &&
  value.data.countries.every(isPlace);
