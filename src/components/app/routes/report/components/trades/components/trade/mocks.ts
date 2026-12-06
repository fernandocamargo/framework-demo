import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  sell: {
    buy: "Buy",
    price: 91_234.5,
    quantity: 0.015,
    sell: "Sell",
    side: "sell",
    time: "2026-11-23T10:00:00Z",
  },
  typical: {
    buy: "Buy",
    price: 91_234.5,
    quantity: 0.015,
    sell: "Sell",
    side: "buy",
    time: "2026-11-23T10:00:00Z",
  },
} satisfies Mocks<Props>;
