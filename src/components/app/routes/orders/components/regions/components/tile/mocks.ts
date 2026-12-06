import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  texasSelected: {
    code: "TX",
    current: true,
    href: "/orders",
    label: "Texas, 3 orders",
    lat: 31.05,
    lng: -97.56,
    max: 10,
    name: "Texas",
    orders: 3,
    value: 162,
  },
  typical: {
    code: "AK",
    current: false,
    href: "/orders?region=AK",
    label: "Alaska, no orders",
    lat: 61.37,
    lng: -152.4,
    max: 1,
    name: "Alaska",
    orders: 0,
    value: 0,
  },
  unknown: {
    code: "??",
    current: false,
    href: "/orders?region=unknown",
    label: "Unknown, 2 orders",
    lat: null,
    lng: null,
    max: 2,
    name: "Unknown",
    orders: 2,
    value: 100,
  },
} satisfies Mocks<Props>;
