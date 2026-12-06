import type { Trade } from "@/services/trades/types";

export default {
  empty: {},
  typical: {},
};

export const routes = {
  empty: { data: [] },
  typical: {
    data: [
      {
        id: 1,
        price: 91_234.5,
        quantity: 0.015,
        side: "buy",
        time: "2026-11-23T10:00:00Z",
      },
    ],
  },
} satisfies Record<string, { data: readonly Trade[] }>;
