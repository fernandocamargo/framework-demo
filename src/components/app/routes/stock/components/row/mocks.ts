import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  emptyStock: {
    highPrice: { text: "$49.00", value: 49 },
    href: "/products?category=groceries",
    lowPrice: { text: "$3.00", value: 3 },
    meter: { max: 100, value: 0 },
    name: "Groceries",
    offers: { text: "4", value: 4 },
    units: { text: "0", value: 0 },
    value: "$0.00",
  },
  typical: {
    highPrice: { text: "$49.00", value: 49 },
    href: "/products?category=groceries",
    lowPrice: { text: "$3.00", value: 3 },
    meter: { max: 100, value: 24 },
    name: "Groceries",
    offers: { text: "4", value: 4 },
    units: { text: "24", value: 24 },
    value: "$312.00",
  },
} satisfies Mocks<Props>;
