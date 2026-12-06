import type { Mocks } from "framework";

import type { watch } from "./index";

export default {
  watch: {
    empty: [],
    typical: [{ id: "1/7", line: "7", x: 299, y: 380 }],
  },
} satisfies Mocks<{ watch: typeof watch }>;
