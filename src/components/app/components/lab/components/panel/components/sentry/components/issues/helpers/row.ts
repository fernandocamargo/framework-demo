import { createElement } from "react";
import type { ReactNode } from "react";

import type { present } from "@/components/app/components/lab/components/panel/components/sentry/components/issues/props";

export const row = (
  events: (values: { count: number }) => ReactNode,
  {
    count,
    culprit,
    id,
    lastSeen,
    permalink,
    seen,
    shortId,
    title,
  }: ReturnType<typeof present>,
) =>
  createElement(
    "li",
    { key: id },
    createElement(
      "a",
      { href: permalink, rel: "noreferrer", target: "_blank" },
      createElement("mark", null, shortId),
      " ",
      title,
    ),
    culprit ? createElement("code", null, culprit) : null,
    createElement(
      "div",
      null,
      createElement("span", null, events({ count: Number(count) })),
      createElement("time", { dateTime: lastSeen }, seen),
    ),
  );
