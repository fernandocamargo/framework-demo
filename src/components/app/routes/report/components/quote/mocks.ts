import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  steady: {
    change: { text: "0%", value: 0 },
    code: "EUR",
    high: { text: "0.8740", value: 0.874 },
    low: { text: "0.8740", value: 0.874 },
    name: "Euro",
    range: "Latest rate within the observed range",
    rate: { text: "0.8740", value: 0.874 },
  },
  typical: {
    change: { text: "+0.23%", value: 0.0023 },
    code: "EUR",
    high: { text: "0.8760", value: 0.876 },
    low: { text: "0.8720", value: 0.872 },
    name: "Euro",
    range: "Latest rate within the observed range",
    rate: { text: "0.8740", value: 0.874 },
  },
} satisfies Mocks<Props>;
