import type { Mocks } from "framework";

import type { weekly } from "./index";

export default {
  weekly: {
    empty: [],
    typical: [
      { base: "USD", date: "2026-10-12", quote: "EUR", rate: 0.86 },
      { base: "USD", date: "2026-10-14", quote: "EUR", rate: 0.87 },
    ],
  },
} satisfies Mocks<{ weekly: typeof weekly }>;
