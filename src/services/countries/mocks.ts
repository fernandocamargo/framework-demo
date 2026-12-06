import type { Mocks } from "framework";

import type { byCurrency } from "./index";

export const countries = new Map([
  [
    "EUR",
    [
      { code: "DE", currencies: ["EUR"], name: "Germany" },
      { code: "FR", currencies: ["EUR"], name: "France" },
    ],
  ],
  ["GBP", [{ code: "GB", currencies: ["GBP"], name: "United Kingdom" }]],
]);

export const none = new Map<
  string,
  { code: string; currencies: string[]; name: string }[]
>();

export default {
  byCurrency: { empty: none, typical: countries },
} satisfies Mocks<{ byCurrency: typeof byCurrency }>;
