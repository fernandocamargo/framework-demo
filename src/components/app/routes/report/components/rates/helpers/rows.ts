import type { ReactNode } from "react";
import { createElement } from "react";

import Quote from "@/components/app/routes/report/components/quote";
import type {
  Figure,
  Report,
} from "@/components/app/routes/report/components/rates/types";
import type { Message } from "framework";

export const createFigure = (
  labels: Record<Figure["key"], string>,
  { key, text, value }: Figure,
) =>
  createElement(
    "div",
    { key },
    createElement("dt", null, labels[key]),
    createElement("dd", null, createElement("data", { value }, text)),
  );

export const createQuote = (range: string, row: Report["rows"][number]) =>
  createElement(Quote, { ...row, key: row.code, range });

export const createLocation = (
  summary: Message<"components/app/routes/report/components/rates/places/summary">,
  { code, count, text }: Report["locations"][number],
) =>
  createElement(
    "li",
    { key: code },
    createElement("strong", null, code),
    " ",
    createElement("span", null, summary({ count })),
    createElement("p", null, text),
  );

export const createMove = ({ code, text, value }: Report["moves"][number]) =>
  createElement(
    "li",
    { key: code },
    createElement("span", null, code),
    createElement("data", { value }, text),
  );

export const createColumn = (label: string, index: number) =>
  createElement("th", { key: index, scope: "col" }, label);

export const createMetadata = (
  labels: Record<Figure["key"], string>,
  { key, text }: Figure,
) => createElement("span", { key }, ` · ${labels[key]} ${text}`);

export const createTableGroup = (label: string, content: ReactNode) =>
  createElement(
    "figure",
    {
      "aria-label": label,
      className: "react-aria-Group",
      role: "group",
      tabIndex: 0,
    },
    content,
  );
