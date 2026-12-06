import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  typical: { available: true, id: "next", keys: "]", label: "Next page" },
  unavailableCommand: {
    available: false,
    id: "previous",
    keys: "[",
    label: "Previous page",
  },
} satisfies Mocks<Props>;
