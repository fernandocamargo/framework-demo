import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  empty: { tiles: [] },
  typical: {
    mapStyle: {
      layers: [
        {
          id: "background",
          paint: { "background-color": "#e8edf0" },
          type: "background",
        },
      ],
      sources: {},
      version: 8,
    },
    tiles: [
      {
        code: "TX",
        lat: 31.05,
        lng: -97.56,
        name: "Texas",
        orders: 3,
        value: 162,
      },
      {
        code: "AK",
        lat: 61.37,
        lng: -152.4,
        name: "Alaska",
        orders: 0,
        value: 0,
      },
    ],
  },
} satisfies Mocks<Props>;
