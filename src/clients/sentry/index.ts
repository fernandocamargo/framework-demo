import type { BrowserOptions } from "@sentry/browser";

import { describeError, getTelemetryHistory } from "framework";
import type { FailureDetail, TelemetryEvent } from "framework";

import type {
  SentryConfig,
  SentryInitConfig,
  SentryLoader,
  SentrySdk,
  SentryState,
  SentryTarget,
} from "./types";

export const logSentryError = (cause: unknown) => {
  const { error: write } = console;

  write("[monitoring:sentry]", cause);
};

export const parseDsn = (dsn: string | undefined): SentryTarget | undefined => {
  if (!dsn) return undefined;

  try {
    const { host, pathname } = new URL(dsn);
    const projectId = pathname.replace(/^\//u, "");

    return host && projectId ? { host, projectId } : undefined;
  } catch {
    return undefined;
  }
};

export const importSentry: SentryLoader = () => import("@sentry/browser");

export const initSentry = async (
  config: SentryInitConfig,
  loadSdk: SentryLoader,
): Promise<SentrySdk> => {
  const sdk = await loadSdk();

  const options: BrowserOptions = {
    defaultIntegrations: false,
    dsn: config.dsn,
  };

  if (config.environment) options.environment = config.environment;

  if (config.release) options.release = config.release;

  sdk.init(options);

  return sdk;
};

export const loadSentry = (
  config: SentryInitConfig,
  state: SentryState,
  loadSdk: SentryLoader,
) => {
  if (!state.ready) state.ready = initSentry(config, loadSdk);

  return state.ready;
};

export const captureFailure = async (
  config: SentryConfig,
  state: SentryState,
  loadSdk: SentryLoader,
  failure: FailureDetail,
): Promise<string | undefined> => {
  if (!config.dsn) return undefined;

  let sdk: SentrySdk;

  try {
    sdk = await loadSentry(
      {
        dsn: config.dsn,
        environment: config.environment,
        release: config.release,
      },
      state,
      loadSdk,
    );
  } catch (cause) {
    state.ready = undefined;
    logSentryError(cause);

    return undefined;
  }

  state.loaded = sdk;

  try {
    const snapshot = await failure.snapshot();
    const history = getTelemetryHistory().slice(-20);

    const sessionId = history.at(-1)?.session.id;

    return sdk.captureException(failure.error, {
      extra: {
        componentStack: failure.componentStack,
        error: describeError(failure.error),
        location: failure.location,
        sessionNarrative: history.map(narrativeEntry),
        snapshot,
        status: failure.status,
        statusText: failure.statusText,
      },
      tags: {
        folder: failure.folder ?? "app",
        handled: String(failure.handled),
        inline: String(Boolean(failure.inline)),
        sessionId,
        source: failure.source ?? "unknown",
        surface: failure.surface,
      },
    });
  } catch (cause) {
    logSentryError(cause);

    return undefined;
  }
};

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

export const addTelemetryBreadcrumb = (
  state: SentryState,
  event: TelemetryEvent,
) => {
  state.loaded?.addBreadcrumb({
    category: "telemetry",
    data: {
      kind: event.kind,
      route: event.route,
      seq: event.session.seq,
      sessionId: event.session.id,
      trail: event.trail.map(telemetryNode),
    },
    message: event.narrative,
    type: "user",
  });
};

export const createClient = (config: SentryConfig) => {
  const state: SentryState = { ready: undefined };

  return {
    breadcrumb: addTelemetryBreadcrumb.bind(undefined, state),
    capture: captureFailure.bind(undefined, config, state, importSentry),
  };
};

export default ({
  environment: { mode, SENTRY_DSN, SENTRY_ENVIRONMENT, SENTRY_RELEASE },
}) =>
  createClient({
    dsn: SENTRY_DSN,
    environment: SENTRY_ENVIRONMENT ?? mode,
    release: SENTRY_RELEASE,
  });
