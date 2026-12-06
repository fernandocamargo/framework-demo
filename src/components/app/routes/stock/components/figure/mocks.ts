import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  longLabel: {
    label: "Products with low inventory",
    text: "1,234,567",
    value: 1_234_567,
  },
  typical: { label: "Units", text: "240", value: 240 },
  zero: { label: "Out of stock", text: "0", value: 0 },
} satisfies Mocks<Props>;
