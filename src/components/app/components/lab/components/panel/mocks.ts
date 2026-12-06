import type { Mocks } from "framework";

import { ignore } from "./helpers/examples";
import type { Props } from "./types";

export default {
  typical: {
    disclosure: {
      collapse: ignore,
      expand: ignore,
      isExpanded: true,
      setExpanded: ignore,
      toggle: ignore,
    },
  },
} satisfies Mocks<Props>;
