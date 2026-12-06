import type { Mocks } from "framework";

import { ignore } from "./helpers/examples";
import type { Props } from "./types";

export default {
  expanded: {
    disclosure: {
      collapse: ignore,
      expand: ignore,
      isExpanded: true,
      setExpanded: ignore,
      toggle: ignore,
    },
    label: "Take the tour",
    shortcut: "Start the tour",
  },
  typical: {
    disclosure: {
      collapse: ignore,
      expand: ignore,
      isExpanded: false,
      setExpanded: ignore,
      toggle: ignore,
    },
    label: "Take the tour",
    shortcut: "Start the tour",
  },
} satisfies Mocks<Props>;
