import type { captureException, init } from "@sentry/browser";

export type SentrySdk = {
  captureException: typeof captureException;
  init: typeof init;
};

export type SentryLoader = () => Promise<SentrySdk>;

export type SentryState = {
  ready: Promise<SentrySdk> | undefined;
};
