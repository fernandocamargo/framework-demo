import type { captureException, init } from "@sentry/browser";

export type SentryConfig = {
  dsn?: string;
  environment?: string;
  release?: string;
};

export type SentryInitConfig = {
  dsn: string;
  environment?: string;
  release?: string;
};

export type SentrySdk = {
  captureException: typeof captureException;
  init: typeof init;
};

export type SentryLoader = () => Promise<SentrySdk>;

export type SentryState = {
  ready: Promise<SentrySdk> | undefined;
};

export type SentryTarget = {
  host: string;
  projectId: string;
};
