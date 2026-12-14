import type { TelemetryEvent } from "framework";

export const observe =
  ({
    clients: {
      posthog: { track },
      sentry: { breadcrumb },
    },
  }) =>
  (event: TelemetryEvent) => {
    breadcrumb(event);
    void track(event);
  };
