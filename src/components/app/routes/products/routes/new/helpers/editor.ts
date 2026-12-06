import { createElement } from "react";

import Editor from "@/components/app/routes/products/routes/:id/routes/edit";

export const render = (intent: EventTarget) =>
  createElement(Editor, { intent });
