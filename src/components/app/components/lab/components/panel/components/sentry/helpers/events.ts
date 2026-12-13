import { createElement } from "react";

import type { Entry } from "@/store/slices/lab/types";
import type { Intl } from "framework";

export const isSentry = ({ kind }: Entry) => kind === "sentry";

export const selectSentry = (entries: Entry[]) => entries.filter(isSentry);

export const isEmpty = (entries: Entry[]) => entries.length === 0;

export const formatRelease = (release: string | undefined) =>
  release?.replace(/@([0-9a-f]{7})[0-9a-f]{33}$/u, "@$1");

export const split = (text: string) => {
  const separator = text.indexOf(" · ");

  return separator === -1
    ? { eventId: undefined, summary: text }
    : {
        eventId: text.slice(0, separator),
        summary: text.slice(separator + 3),
      };
};

export const describe = (
  eventLabel: string,
  formatTime: Intl["formatTime"],
  entry: Entry,
) => {
  const { eventId, summary } = split(entry.text);

  return createElement(
    "li",
    { key: entry.id },
    createElement(
      "code",
      null,
      eventId ? `${eventLabel} ${eventId.slice(0, 12)}` : eventLabel,
    ),
    createElement(
      "time",
      { dateTime: new Date(entry.at).toISOString() },
      formatTime(entry.at, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    ),
    createElement("span", null, summary),
  );
};

export const render = (
  entries: Entry[],
  eventLabel: string,
  formatTime: Intl["formatTime"],
) => entries.map(describe.bind(undefined, eventLabel, formatTime));
