import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  longTitle: {
    id: 1,
    title:
      "A very long product title for a detailed catalogue item with extended descriptive text",
  },
  typical: { id: 1, query: "?q=lamp", title: "Lamp A" },
} satisfies Mocks<Props>;
