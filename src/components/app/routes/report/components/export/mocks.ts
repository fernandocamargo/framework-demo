import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  noRows: { date: "2026-10-16", rows: [] },
  typical: {
    date: "2026-10-16",
    rows: [
      {
        change: -0.04,
        code: "BRL",
        high: 5.25,
        low: 5.04,
        name: "Brazilian Real",
        rate: 5.04,
      },
      {
        change: 0.875 / 0.86 - 1,
        code: "EUR",
        high: 0.875,
        low: 0.86,
        name: "Euro",
        rate: 0.875,
      },
    ],
  },
} satisfies Mocks<Props>;
