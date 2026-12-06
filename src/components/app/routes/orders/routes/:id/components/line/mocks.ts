import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  longTitle: {
    id: 1,
    quantity: 12,
    quantityText: "12 ×",
    thumbnail: "https://placehold.co/240x180?text=Lamp+A",
    title: "A long product name for a decorative reading lamp",
    total: "$324.00",
  },
  typical: {
    id: 1,
    quantity: 2,
    quantityText: "2 ×",
    thumbnail: "https://placehold.co/240x180?text=Lamp+A",
    title: "Lamp A",
    total: "$54.00",
  },
} satisfies Mocks<Props>;
