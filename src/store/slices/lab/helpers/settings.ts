import type { Settings } from "@/store/slices/lab/types";

export const accepts = (
  entry: [string, unknown],
): entry is [keyof Settings, Settings[keyof Settings]] => {
  const [name, value] = entry;

  switch (name) {
    case "expired":
    case "offline":
      return typeof value === "boolean";
    case "failureRate":
      return (
        typeof value === "number" &&
        Number.isFinite(value) &&
        value >= 0 &&
        value <= 1
      );
    case "force":
      return value === 0 || value === 429 || value === 500;
    case "latency":
      return (
        typeof value === "number" &&
        Number.isSafeInteger(value) &&
        value >= 0 &&
        value <= 3000
      );
    case "tokenMinutes":
      return value === 1 || value === 5 || value === 30;
    default:
      return false;
  }
};
