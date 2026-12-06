import type { Mocks } from "framework";

import type { watch } from "./index";

export default {
  watch: {
    empty: [],
    typical: [
      {
        id: 8,
        price: 91_234.5,
        quantity: 0.015,
        side: "buy",
        time: "2026-11-23T10:00:00.000Z",
      },
    ],
  },
} satisfies Mocks<{ watch: typeof watch }>;
