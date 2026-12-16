import { narrativeEntry, telemetryNode } from "@/helpers/telemetry";
import {
  describeError,
  getTelemetryHistory,
  getTelemetrySession,
} from "framework";
import type { FailureDetail, TelemetryEvent } from "framework";

import { DEFAULT_HOST } from "./constants";
import type { PostHogClient, PostHogLoader, PostHogState } from "./types";

export const logPostHogError = (cause: unknown) => {
  const { error: write } = console;

  write("[monitoring:posthog]", cause);
};

export const importPostHog: PostHogLoader = async () =>
  (await import("posthog-js/dist/module.slim.no-external")).default;

export const initPostHog = async (
  key: string,
  host: string | undefined,
  loadSdk: PostHogLoader,
): Promise<PostHogClient> => {
  const posthog = await loadSdk();

  posthog.init(key, {
    advanced_disable_feature_flags: true,
    api_host: host ?? DEFAULT_HOST,
    autocapture: false,
    capture_dead_clicks: false,
    capture_exceptions: false,
    capture_pageview: false,
    capture_performance: false,
    disable_external_dependency_loading: true,
    disable_session_recording: true,
    disable_surveys: true,
    persistence: "memory",
  });

  return posthog;
};

export const loadPostHog = (
  key: string,
  host: string | undefined,
  state: PostHogState,
  loadSdk: PostHogLoader,
) => {
  if (!state.ready) state.ready = initPostHog(key, host, loadSdk);

  return state.ready;
};

export const captureFailure = async (
  key: string | undefined,
  host: string | undefined,
  state: PostHogState,
  loadSdk: PostHogLoader,
  failure: FailureDetail,
) => {
  if (!key) return;

  let posthog: PostHogClient;

  try {
    posthog = await loadPostHog(key, host, state, loadSdk);
  } catch (cause) {
    state.ready = undefined;
    logPostHogError(cause);

    return;
  }

  try {
    const snapshot = await failure.snapshot();

    posthog.captureException(failure.error, {
      componentStack: failure.componentStack,
      error: describeError(failure.error),
      folder: failure.folder ?? "app",
      handled: failure.handled,
      inline: Boolean(failure.inline),
      location: failure.location,
      session_id: getTelemetrySession().id,
      session_narrative: getTelemetryHistory().slice(-20).map(narrativeEntry),
      snapshot,
      source: failure.source ?? "unknown",
      status: failure.status,
      statusText: failure.statusText,
      surface: failure.surface,
    });
  } catch (cause) {
    logPostHogError(cause);
  }
};

export const trackTelemetry = async (
  key: string | undefined,
  host: string | undefined,
  state: PostHogState,
  loadSdk: PostHogLoader,
  event: TelemetryEvent,
) => {
  if (!key) return;

  try {
    const posthog = await loadPostHog(key, host, state, loadSdk);
    posthog.capture(
      event.kind === "pageview" ? "$pageview" : `stockroom:${event.kind}`,
      {
        delta_ms: event.session.deltaMs,
        elapsed_ms: event.session.elapsedMs,
        intent: event.intent,
        metrics: event.metrics,
        narrative: event.narrative,
        route: event.route,
        seq: event.session.seq,
        session_id: event.session.id,
        target: event.target,
        trail: event.trail.map(telemetryNode),
        visit_id: event.session.visitId,
      },
    );
  } catch (cause) {
    state.ready = undefined;
    logPostHogError(cause);
  }
};

export default ({ env: { posthogHost, posthogKey } }) => {
  const state: PostHogState = { ready: undefined };

  return {
    capture: captureFailure.bind(
      undefined,
      posthogKey,
      posthogHost,
      state,
      importPostHog,
    ),
    track: trackTelemetry.bind(
      undefined,
      posthogKey,
      posthogHost,
      state,
      importPostHog,
    ),
  };
};
