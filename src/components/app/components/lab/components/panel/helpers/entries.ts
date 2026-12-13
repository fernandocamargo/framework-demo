import { createElement } from "react";

import type { Entry } from "@/store/slices/lab/types";
import type { Intl } from "framework";

export const isEmpty = (entries: Entry[]) => entries.length === 0;

export const isFailure = ({ kind }: Entry) =>
  kind === "failed" || kind === "fault";

export const countFailed = (entries: Entry[]) =>
  entries.filter(isFailure).length;

export const statusOf = (kind: Entry["kind"]) => {
  switch (kind) {
    case "failed":
    case "fault":
      return "https://schema.org/FailedActionStatus";
    case "refresh":
    case "retry":
      return "https://schema.org/ActiveActionStatus";
    case "stale":
      return "https://schema.org/PotentialActionStatus";
    default:
      return "https://schema.org/CompletedActionStatus";
  }
};

export const describe = (
  kinds: Record<Entry["kind"], string>,
  formatTime: Intl["formatTime"],
  entry: Entry,
) =>
  createElement(
    "li",
    {
      itemScope: true,
      itemType: "https://schema.org/Action",
      key: entry.id,
    },
    createElement("link", {
      href: statusOf(entry.kind),
      itemProp: "actionStatus",
    }),
    createElement(
      "time",
      {
        dateTime: new Date(entry.at).toISOString(),
        itemProp: "startTime",
      },
      formatTime(entry.at, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    ),
    createElement("span", { itemProp: "name" }, kinds[entry.kind]),
    createElement("span", { itemProp: "description" }, entry.text),
  );

export const render = (
  entries: Entry[],
  kinds: Record<Entry["kind"], string>,
  formatTime: Intl["formatTime"],
) => entries.map(describe.bind(undefined, kinds, formatTime));
