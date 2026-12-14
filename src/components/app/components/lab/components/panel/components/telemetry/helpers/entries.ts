import { createElement } from "react";

import type { TelemetryEvent, TelemetryTrailNode } from "framework";

import { elapsed } from "./format";

export const chip = (node: TelemetryTrailNode) =>
  createElement("span", { key: `${node.folder}:${node.name}` }, node.name);

export const item = (event: TelemetryEvent) =>
  createElement(
    "li",
    { key: event.id },
    createElement("strong", null, `#${event.session.seq} · ${event.kind}`),
    createElement(
      "time",
      null,
      ` ${elapsed(event.session.elapsedMs)} · +${event.session.deltaMs}ms`,
    ),
    createElement("p", null, event.narrative),
    event.trail.length
      ? createElement("div", null, event.trail.map(chip))
      : null,
  );

export const entries = (events: readonly TelemetryEvent[]) =>
  [...events].reverse().map(item);
