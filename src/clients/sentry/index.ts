import { describeError } from "framework";
import type { FailureDetail } from "framework";

import type { SentryLoader, SentrySdk, SentryState } from "./types";

export const logSentryError = (cause: unknown) => {
  const { error: write } = console;

  write("[monitoring:sentry]", cause);
};

export const importSentry: SentryLoader = () => import("@sentry/browser");

export const initSentry = async (
  dsn: string,
  loadSdk: SentryLoader,
): Promise<SentrySdk> => {
  const sdk = await loadSdk();
  sdk.init({ defaultIntegrations: false, dsn });

  return sdk;
};

export const loadSentry = (
  dsn: string,
  state: SentryState,
  loadSdk: SentryLoader,
) => {
  if (!state.ready) state.ready = initSentry(dsn, loadSdk);

  return state.ready;
};

export const captureFailure = async (
  dsn: string | undefined,
  state: SentryState,
  loadSdk: SentryLoader,
  failure: FailureDetail,
) => {
  if (!dsn) return;

  let sdk: SentrySdk;

  try {
    sdk = await loadSentry(dsn, state, loadSdk);
  } catch (cause) {
    state.ready = undefined;
    logSentryError(cause);

    return;
  }

  try {
    const snapshot = await failure.snapshot();

    sdk.captureException(failure.error, {
      extra: {
        componentStack: failure.componentStack,
        error: describeError(failure.error),
        location: failure.location,
        snapshot,
        status: failure.status,
        statusText: failure.statusText,
      },
      tags: {
        folder: failure.folder ?? "app",
        handled: String(failure.handled),
        inline: String(Boolean(failure.inline)),
        source: failure.source ?? "unknown",
        surface: failure.surface,
      },
    });
  } catch (cause) {
    logSentryError(cause);
  }
};

export default ({ env: { sentryDsn } }) => {
  const state: SentryState = { ready: undefined };

  return {
    capture: captureFailure.bind(undefined, sentryDsn, state, importSentry),
  };
};
