import { createElement } from "react";

import type { Entry } from "@/store/slices/lab/types";
import type { Intl } from "framework";

export const SURFACE_PATTERN = /^\[([a-z]+)\]\s+/u;

export const isSentry = ({ kind }: Entry) => kind === "sentry";

export const selectSentry = (entries: Entry[]) => entries.filter(isSentry);

export const isEmpty = (entries: Entry[]) => entries.length === 0;

export const formatRelease = (release: string | undefined) =>
  release?.replace(/@([0-9a-f]{7})[0-9a-f]{33}$/u, "@$1");

export const split = (text: string) => {
  const separator = text.indexOf(" · ");

  const eventId = separator === -1 ? undefined : text.slice(0, separator);
  const body = separator === -1 ? text : text.slice(separator + 3);
  const surfaceMatch = SURFACE_PATTERN.exec(body);
  const surface = surfaceMatch?.[1];
  const summary = surfaceMatch ? body.slice(surfaceMatch[0].length) : body;

  return { eventId, summary, surface };
};

export const describe = (
  eventLabel: string,
  formatTime: Intl["formatTime"],
  entry: Entry,
) => {
  const { eventId, summary, surface } = split(entry.text);

  return createElement(
    "li",
    { key: entry.id },
    createElement(
      "div",
      null,
      surface
        ? createElement("mark", { "data-surface": surface }, surface)
        : null,
      createElement(
        "code",
        null,
        eventId ? `${eventLabel} ${eventId.slice(0, 12)}` : eventLabel,
      ),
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
