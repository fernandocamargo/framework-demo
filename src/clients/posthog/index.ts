import { describeError } from "framework";
import type { FailureDetail } from "framework";

import { DEFAULT_HOST } from "./constants";
import type { PostHogClient, PostHogLoader, PostHogState } from "./types";

export const logPostHogError = (cause: unknown) => {
  const { error: write } = console;

  write("[monitoring:posthog]", cause);
};

export const importPostHog: PostHogLoader = async () =>
  (await import("posthog-js")).default;

export const initPostHog = async (
  key: string,
  host: string | undefined,
  loadSdk: PostHogLoader,
): Promise<PostHogClient> => {
  const posthog = await loadSdk();

  posthog.init(key, {
    api_host: host ?? DEFAULT_HOST,
    autocapture: false,
    capture_exceptions: false,
    capture_pageview: false,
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
  };
};
