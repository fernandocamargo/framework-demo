import { createElement } from "react";
import { Button, Heading } from "react-aria-components";

import { TITLE } from "@/components/app/routes/products/routes/:id/constants";

export const createFallback = (close: string, loading: string) =>
  createElement(
    "article",
    { "aria-busy": "true" },
    createElement(
      "header",
      null,
      createElement(Heading, { id: TITLE, slot: "title" }, loading),
      createElement(
        Button,
        { "aria-label": close, slot: "close" },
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
