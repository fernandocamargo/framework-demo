import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  longCustomer: {
    city: "San Francisco",
    customer: "Alexandria Montgomery",
    id: 12_345,
    items: 12,
    itemsText: "12 items",
    number: "Order 12345",
    price: { text: "$1,234.00", value: 1234 },
    query: "?region=CA",
    region: "CA",
  },
  typical: {
    city: "Austin",
    customer: "Alex R.",
    id: 12,
    items: 1,
    itemsText: "1 item",
    number: "Order 12",
    price: { text: "$54.00", value: 54 },
    region: "TX",
  },
} satisfies Mocks<Props>;
