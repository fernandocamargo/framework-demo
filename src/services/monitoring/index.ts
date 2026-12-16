import { record } from "@/store/slices/lab/helpers/session";
import type { FailureDetail } from "framework";

import { formatLocation, formatSite } from "./helpers/format";
import { recordSentry } from "./helpers/sentry";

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
    const summary = `[${surface}] ${site}: ${error.message}${suffix}`;

    write(`[${surface}] ${site}${suffix}`, error);
    record("failed", summary);
    send(failure);
    void captureSentry(failure).then(recordSentry.bind(undefined, summary));
    void capturePostHog(failure);
  };

export const readIssues = () => async () => {
  const { loadSnapshot } = await import("@/clients/sentry/snapshot");

  return loadSnapshot();
};
