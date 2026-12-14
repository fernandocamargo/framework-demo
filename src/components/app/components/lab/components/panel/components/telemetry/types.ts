import type { TelemetryEvent } from "framework";

export type Context = { readonly events: readonly TelemetryEvent[] };

export type RecordEvent = {
  readonly events: readonly TelemetryEvent[];
  readonly type: "record";
};

export type Event = RecordEvent | { readonly type: "reset" };

export type Events = {
  record: { events: readonly TelemetryEvent[] };
  reset: object;
};
