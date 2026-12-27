import { createElement } from "react";

import { TITLE } from "@/components/app/routes/products/constants";

export const createFallback = (
  close: () => void,
  label: string,
  loading: string,
) =>
  createElement(
    "article",
    { "aria-busy": "true" },
    createElement(
      "header",
      null,
      createElement("h2", { id: TITLE }, loading),
      createElement(
        "button",
        { "aria-label": label, onClick: close, type: "button" },
        createElement("span", { "aria-hidden": "true" }, "×"),
        label,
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

export const load = () =>
  import("@/components/app/routes/products/routes/:id/components/detail");
