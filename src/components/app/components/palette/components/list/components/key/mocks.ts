import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  typical: {
    available: "Available",
    command: { available: true, id: "next", keys: "]", label: "Next page" },
    unavailable: "Unavailable",
  },
  unavailableKey: {
    available: "Available",
    command: {
      available: false,
      id: "previous",
      keys: "[",
      label: "Previous page",
    },
    unavailable: "Unavailable",
  },
} satisfies Mocks<Props>;
