import { createElement } from "react";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export const createFallback = (close: string, loading: string) =>
  createElement(
    "article",
    { "aria-busy": "true" },
    createElement(
      "header",
      null,
      createElement("h2", { id: TITLE }, loading),
      createElement(
        "button",
        { "aria-label": close, type: "button" },
        createElement("span", { "aria-hidden": "true" }, "×"),
        close,
      ),
    ),
    createElement(
      "ul",
      { "aria-hidden": "true" },
      createElement("li"),
      createElement("li"),
      createElement("li"),
    ),
  );

export default () =>
  import("@/components/app/routes/products/routes/:id/components/detail");
