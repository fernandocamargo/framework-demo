import type { Snapshot } from "@/services/earthquakes/types";

import { ignore } from "./props";

export default {
  failed: {},
  loading: {},
  typical: {},
};

export const routes = {
  failed: {
    data: {
      catalogue: { message: "Catalogue unavailable" },
      events: [],
      retry: ignore,
      satellite: ignore,
      socket: "reconnecting",
    },
  },
  loading: {
    data: {
      catalogue: "loading",
      events: [],
      retry: ignore,
      satellite: ignore,
      socket: "connecting",
    },
  },
  typical: {
    data: {
      catalogue: "ready",
      events: [],
      retry: ignore,
      satellite: ignore,
      socket: "connecting",
    },
  },
} satisfies Record<string, { data: Snapshot }>;
