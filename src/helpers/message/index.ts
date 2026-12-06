export const isRecord = (value: unknown): value is object =>
  value !== null && typeof value === "object" && !Array.isArray(value);

export const isNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

export const isText = (value: unknown): value is string =>
  typeof value === "string";

export function message(text: string) {
  try {
    const value: unknown = JSON.parse(text);

    if (isRecord(value)) return value;
  } catch {
    return undefined;
  }

  return undefined;
}
