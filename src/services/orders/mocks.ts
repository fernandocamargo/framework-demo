import type { Mocks } from "framework";

import type { get, list } from "./index";

export const order = {
  customer: {
    address: {
      city: "Austin",
      country: "United States",
      postalCode: "78701",
      region: "TX",
      street: "12 Oak Street",
    },
    firstName: "Alex",
    id: 1,
    lastName: "Reed",
  },
  id: 1,
  items: 1,
  quantity: 2,
  total: 54,
};

export default {
  get: {
    typical: {
      ...order,
      lines: [
        {
          id: 1,
          price: 30,
          quantity: 2,
          thumbnail: "https://placehold.co/240x180?text=Lamp+A",
          title: "Lamp A",
          total: 54,
        },
      ],
    },
  },
  list: { empty: [], typical: [order] },
} satisfies Mocks<{ get: typeof get; list: typeof list }>;
