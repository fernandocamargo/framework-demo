import { createElement } from "react";

export const createColumn = (label: string) =>
  createElement("th", { key: label, scope: "col" }, label);
