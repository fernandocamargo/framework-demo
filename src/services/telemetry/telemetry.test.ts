import { expect, test, vi } from "vitest";

import {
  clearTelemetry,
  dispatchTelemetry,
  getTelemetryHistory,
} from "framework";
import type { TelemetryEvent } from "framework";
import { make } from "framework/testing";

import { observe } from "./index";

test("forwards each event to both sinks", () => {
  const track = vi.fn<(event: TelemetryEvent) => Promise<void>>();
  const breadcrumb = vi.fn<(event: TelemetryEvent) => void>();
  clearTelemetry();
  dispatchTelemetry(undefined, { kind: "click" });
  const event = getTelemetryHistory()[0];

  if (!event) throw new Error("Missing telemetry event");

  make(observe, { clients: { posthog: { track }, sentry: { breadcrumb } } })(
    event,
  );
  expect(track).toHaveBeenCalledWith(event);
  expect(breadcrumb).toHaveBeenCalledWith(event);
  clearTelemetry();
});
