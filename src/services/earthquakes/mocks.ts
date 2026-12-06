import type { Mocks } from "framework";

import type { detail, recent, watch } from "./index";

export const events = [
  {
    depth: 19,
    id: "ridge",
    lat: -21.1,
    lon: -68.1,
    magnitude: 4.6,
    region: "Pacific Ridge",
    revised: Date.parse("2026-11-23T10:00:00Z"),
    time: Date.parse("2026-11-23T09:30:00Z"),
  },
  {
    depth: 19,
    id: "coast",
    lat: 37.7,
    lon: -122.4,
    magnitude: 3.7,
    region: "California Coast",
    revised: Date.parse("2026-11-23T10:00:00Z"),
    time: Date.parse("2026-11-23T09:30:00Z"),
  },
];

export const ignore = () => undefined;

export default {
  detail: {
    empty: [],
    typical: [
      { datetime: "2026-11-23T09:30:08Z", id: "PAC/P", phase: "P", sta: "PAC" },
    ],
  },
  recent: { empty: [], typical: events },
  watch: {
    empty: {
      catalogue: "ready",
      events: [],
      retry: ignore,
      satellite: ignore,
      socket: "live",
    },
    typical: {
      catalogue: "ready",
      events: [...events],
      retry: ignore,
      satellite: ignore,
      socket: "live",
    },
  },
} satisfies Mocks<{
  detail: typeof detail;
  recent: typeof recent;
  watch: typeof watch;
}>;
