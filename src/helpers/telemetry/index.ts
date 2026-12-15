import type { TelemetryEvent } from "framework";

export const telemetryNode = (node: TelemetryEvent["trail"][number]) => ({
  ...node,
});

export const narrativeEntry = (event: TelemetryEvent) => ({
  at: event.at,
  kind: event.kind,
  narrative: event.narrative,
  route: event.route,
  seq: event.session.seq,
  trail: event.trail.map(telemetryNode),
});
