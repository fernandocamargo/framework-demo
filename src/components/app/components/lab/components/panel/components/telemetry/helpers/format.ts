import type { TelemetryEvent } from "framework";

export const shortSession = (events: readonly TelemetryEvent[]) =>
  events.at(-1)?.session.id.slice(0, 8) ?? "—";

export const elapsed = (ms: number) => `${(ms / 1000).toFixed(1)}s`;

export const isFriction = (event: TelemetryEvent) =>
  ["dead_click", "form_abandon", "rage_click"].includes(event.kind);

export const countFriction = (events: readonly TelemetryEvent[]) =>
  events.filter(isFriction).length;

export const count = (events: readonly TelemetryEvent[]) => events.length;
