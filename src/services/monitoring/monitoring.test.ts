import { expect, test, vi } from "vitest";

import createBeacon from "@/clients/beacon";
import createPostHog, {
  captureFailure as capturePostHogFailure,
} from "@/clients/posthog";
import type { PostHogClient, PostHogState } from "@/clients/posthog/types";
import {
  captureFailure as captureSentryFailure,
  createClient as createSentry,
  isSentryLoaded,
  parseDsn,
  state as sentryState,
} from "@/clients/sentry";
import type { SentrySdk } from "@/clients/sentry/types";
import { populated } from "@/components/app/components/lab/components/panel/components/sentry/components/issues/mocks";
import { HttpError } from "@/helpers/http";
import { report as createReport, readIssues } from "@/services/monitoring";
import { read } from "@/store/slices/lab/helpers/session";
import {
  clearTelemetry,
  dispatchTelemetry,
  getTelemetryHistory,
  getTelemetrySession,
} from "framework";
import type { FailureDetail } from "framework";
import { make } from "framework/testing";

export const ignore = () => undefined;

export const createDetail = (
  overrides: Partial<FailureDetail> = {},
): FailureDetail => ({
  error: new Error("Monitoring proof"),
  folder: "components/example",
  handled: true,
  inline: false,
  preventToast: ignore,
  snapshot: () => ({ router: { location: { pathname: "/products" } } }),
  surface: "read",
  ...overrides,
});

export function verifyMonitoringAndBeacon() {
  const consoleError = vi.spyOn(console, "error").mockImplementation(ignore);

  const sendBeacon = vi
    .fn<(address: string, body: string) => boolean>()
    .mockReturnValue(true);

  vi.stubGlobal("navigator", { sendBeacon });

  const silentBeacon = createBeacon({
    env: { apiUrl: "https://example.test" },
  });

  const silentSentry = createSentry({ environment: "test" });

  const silentPostHog = createPostHog({
    env: { apiUrl: "https://example.test" },
  });

  const reportSilent = make(createReport, {
    clients: {
      beacon: silentBeacon,
      posthog: silentPostHog,
      sentry: silentSentry,
    },
  });

  try {
    const first = createDetail({ error: new Error("Silent telemetry proof") });
    reportSilent(first);

    expect(consoleError).toHaveBeenCalledExactlyOnceWith(
      "[read] components/example",
      first.error,
    );
    expect(read().entries[0]?.text).toBe(
      "[read] components/example: Silent telemetry proof",
    );
    expect(sendBeacon).not.toHaveBeenCalled();

    const liveBeacon = createBeacon({
      env: {
        apiUrl: "https://example.test",
        failuresUrl: "https://example.test/failures",
      },
    });

    const reportLive = make(createReport, {
      clients: {
        beacon: liveBeacon,
        posthog: silentPostHog,
        sentry: silentSentry,
      },
    });

    const cause = new HttpError(500, "Server failed", {
      method: "PATCH",
      path: "/api/products/1",
    });

    const wrapped = new Error("Beacon proof", { cause });

    reportLive(
      createDetail({
        error: wrapped,
        folder: "components/stock",
        location: "app.js:12:4",
        source: "services/products.setStock",
        status: 500,
        statusText: "Internal Server Error",
        surface: "write",
      }),
    );

    expect(consoleError).toHaveBeenLastCalledWith(
      "[write] components/stock#services/products.setStock (app.js:12:4)",
      wrapped,
    );
    expect(read().entries[0]?.text).toBe(
      "[write] components/stock#services/products.setStock: Beacon proof (app.js:12:4)",
    );
    expect(sendBeacon).toHaveBeenCalledTimes(1);
    const [url, body] = sendBeacon.mock.calls[0] ?? [];
    expect(url).toBe("https://example.test/failures");
    expect(JSON.parse(body ?? "{}")).toMatchObject({
      error: {
        cause: {
          message: "Server failed",
          method: "PATCH",
          name: "HttpError",
          path: "/api/products/1",
          status: 500,
        },
        message: "Beacon proof",
      },
      folder: "components/stock",
      inline: false,
      location: "app.js:12:4",
      source: "services/products.setStock",
      status: 500,
      statusText: "Internal Server Error",
      surface: "write",
    });
  } finally {
    consoleError.mockRestore();
    vi.unstubAllGlobals();
  }
}

test(
  "monitoring service logs to console and lab and sends structured payloads to configured beacon",
  verifyMonitoringAndBeacon,
);

export async function verifyLazySentryAndPostHog() {
  const sentryInit = vi.fn<SentrySdk["init"]>();

  const sentryCaptureException = vi
    .fn<SentrySdk["captureException"]>()
    .mockReturnValue("a1b2c3d4e5f60718293a4b5c6d7e8f90");

  const loadSentrySdk = vi.fn<() => Promise<SentrySdk>>().mockResolvedValue({
    addBreadcrumb: vi.fn<SentrySdk["addBreadcrumb"]>(),
    captureException: sentryCaptureException,
    init: sentryInit,
  });

  const posthogInit = vi.fn<PostHogClient["init"]>();
  const posthogCaptureException = vi.fn<PostHogClient["captureException"]>();

  const loadPostHogSdk = vi
    .fn<() => Promise<PostHogClient>>()
    .mockResolvedValue({
      capture: vi.fn<PostHogClient["capture"]>(),
      captureException: posthogCaptureException,
      init: posthogInit,
    });

  const posthogState: PostHogState = { ready: undefined };

  const first = createDetail({
    error: new Error("First telemetry failure"),
    folder: "components/app/routes/orders",
    location: "orders.js:44:2",
    source: "async",
    status: 503,
    statusText: "Service Unavailable",
    surface: "read",
  });

  const second = createDetail({
    error: new Error("Second telemetry failure"),
    folder: "components/app/routes/stock",
    source: "services/products.setStock",
    surface: "write",
  });

  expect(parseDsn(undefined)).toBeUndefined();
  expect(parseDsn("not-a-url")).toBeUndefined();
  expect(parseDsn("https://public@o123.ingest.de.sentry.io/456")).toEqual({
    host: "o123.ingest.de.sentry.io",
    projectId: "456",
  });

  // Unconfigured DSN/key never loads the SDK at all.
  const skipped = await captureSentryFailure(
    {},
    sentryState,
    loadSentrySdk,
    first,
  );

  expect(skipped).toBeUndefined();
  await capturePostHogFailure(
    undefined,
    undefined,
    posthogState,
    loadPostHogSdk,
    first,
  );
  expect(loadSentrySdk).not.toHaveBeenCalled();
  expect(loadPostHogSdk).not.toHaveBeenCalled();

  expect(isSentryLoaded()).toBe(false);

  const sentryConfig = {
    dsn: "https://public@example.ingest.sentry.io/1",
    environment: "production",
    release: "stockroom@1.0.0",
  };

  const [firstEventId, secondEventId] = await Promise.all([
    captureSentryFailure(sentryConfig, sentryState, loadSentrySdk, first),
    captureSentryFailure(sentryConfig, sentryState, loadSentrySdk, second),
  ]);

  expect(isSentryLoaded()).toBe(true);
  sentryState.ready = undefined;
  delete sentryState.loaded;

  expect(firstEventId).toBe("a1b2c3d4e5f60718293a4b5c6d7e8f90");
  expect(secondEventId).toBe("a1b2c3d4e5f60718293a4b5c6d7e8f90");

  clearTelemetry();

  for (let beat = 0; beat < 22; beat++) {
    dispatchTelemetry(undefined, { kind: "click", route: `/orders/${beat}` });
  }

  const history = getTelemetryHistory().slice(-20);
  const sessionId = getTelemetrySession().id;

  await Promise.all([
    capturePostHogFailure(
      "phc_test_key",
      "https://eu.i.posthog.com",
      posthogState,
      loadPostHogSdk,
      first,
    ),
    capturePostHogFailure(
      "phc_test_key",
      "https://eu.i.posthog.com",
      posthogState,
      loadPostHogSdk,
      second,
    ),
  ]);

  expect(loadSentrySdk).toHaveBeenCalledTimes(1);
  expect(sentryInit).toHaveBeenCalledTimes(1);
  expect(sentryInit).toHaveBeenCalledWith({
    defaultIntegrations: false,
    dsn: "https://public@example.ingest.sentry.io/1",
    environment: "production",
    release: "stockroom@1.0.0",
  });
  expect(sentryCaptureException).toHaveBeenCalledTimes(2);

  const [sentryError, sentryContext] =
    sentryCaptureException.mock.calls[0] ?? [];

  expect(sentryError).toBe(first.error);
  expect(sentryContext).toMatchObject({
    extra: {
      componentStack: undefined,
      error: { message: "First telemetry failure", name: "Error" },
      location: "orders.js:44:2",
      snapshot: { router: { location: { pathname: "/products" } } },
      status: 503,
      statusText: "Service Unavailable",
    },
    tags: {
      folder: "components/app/routes/orders",
      handled: "true",
      inline: "false",
      source: "async",
      surface: "read",
    },
  });

  expect(loadPostHogSdk).toHaveBeenCalledTimes(1);
  expect(posthogInit).toHaveBeenCalledTimes(1);
  expect(posthogInit).toHaveBeenCalledWith("phc_test_key", {
    advanced_disable_feature_flags: true,
    api_host: "https://eu.i.posthog.com",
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
  expect(posthogCaptureException).toHaveBeenCalledTimes(2);

  const [posthogError, posthogContext] =
    posthogCaptureException.mock.calls[0] ?? [];

  expect(history).toHaveLength(20);
  expect(posthogError).toBe(first.error);
  expect(posthogContext).toMatchObject({
    componentStack: undefined,
    error: { message: "First telemetry failure", name: "Error" },
    folder: "components/app/routes/orders",
    handled: true,
    inline: false,
    location: "orders.js:44:2",
    session_id: sessionId,
    session_narrative: history.map(
      ({ at, kind, narrative, route, session, trail }) => ({
        at,
        kind,
        narrative,
        route,
        seq: session.seq,
        trail,
      }),
    ),
    snapshot: { router: { location: { pathname: "/products" } } },
    source: "async",
    status: 503,
    statusText: "Service Unavailable",
    surface: "read",
  });

  clearTelemetry(true);
  await capturePostHogFailure(
    "phc_test_key",
    undefined,
    posthogState,
    loadPostHogSdk,
    first,
  );
  expect(posthogCaptureException).toHaveBeenLastCalledWith(
    first.error,
    expect.objectContaining({
      session_id: sessionId,
      session_narrative: [],
    }),
  );
  clearTelemetry();
}

test(
  "Sentry and PostHog clients initialize lazily once on first failure and attach framework metadata",
  verifyLazySentryAndPostHog,
);

export async function verifyReadIssues() {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(
      new Response(JSON.stringify(populated), {
        headers: { "content-type": "application/json" },
        status: 200,
      }),
    )
    .mockResolvedValueOnce(
      new Response("<!doctype html>", {
        headers: { "content-type": "text/html" },
        status: 200,
      }),
    )
    .mockRejectedValueOnce(new Error("Network error"));

  vi.stubGlobal("fetch", fetchMock);

  try {
    const loadIssues = make(readIssues, {});

    expect(await loadIssues()).toEqual(populated);
    expect(await loadIssues()).toBeNull();
    expect(await loadIssues()).toBeNull();
  } finally {
    vi.unstubAllGlobals();
  }
}

test(
  "readIssues decodes JSON snapshots and returns null for HTML or network errors",
  verifyReadIssues,
);
