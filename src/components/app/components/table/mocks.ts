import { createElement } from "react";

import type { Mocks } from "framework";

import type { Props } from "./types";

export default {
  typical: {
    caption: "USD reference rates",
    children: createElement(
      "tr",
      null,
      createElement("th", { scope: "row" }, "EUR"),
      createElement("td", null, "0.8750"),
      createElement("td", null, "+0.40%"),
    ),
    columns: ["Currency", "Rate", "Change"],
  },
} satisfies Mocks<Props>;
