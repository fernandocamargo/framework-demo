import { record } from "@/store/slices/lab/helpers/session";
import type { FailureDetail } from "framework";

import { formatLocation, formatSite } from "./helpers/format";

export const report =
  ({
    clients: {
      beacon: { send },
      posthog: { capture: capturePostHog },
      sentry: { capture: captureSentry },
    },
  }) =>
  (failure: FailureDetail) => {
    const { error, folder, location, source, surface } = failure;
    const { error: write } = console;
    const site = formatSite(folder, source);
    const suffix = formatLocation(location);

    write(`[${surface}] ${site}${suffix}`, error);
    record("failed", `[${surface}] ${site}: ${error.message}${suffix}`);
    send(failure);
    void captureSentry(failure);
    void capturePostHog(failure);
  };
