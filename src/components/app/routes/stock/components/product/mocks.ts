import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  longTitle: {
    availability: "https://schema.org/LimitedAvailability",
    id: 3,
    label: "1 unit left",
    level: "low",
    stock: 1,
    title: "Organic green tea with jasmine and mint",
  },
  outOfStock: {
    availability: "https://schema.org/OutOfStock",
    id: 2,
    label: "Out of stock",
    level: "out",
    stock: 0,
    title: "Green tea",
  },
  typical: {
    availability: "https://schema.org/LimitedAvailability",
    id: 1,
    label: "3 units left",
    level: "low",
    stock: 3,
    title: "Green tea",
  },
} satisfies Mocks<Props>;
