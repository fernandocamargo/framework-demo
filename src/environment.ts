import type { Env } from "framework";

export const entity = { id: "dummyjson" };

export const env = {
  apiUrl: import.meta.env.VITE_API_URL ?? "https://dummyjson.com",
  failuresUrl: import.meta.env.VITE_FAILURES_URL,
  mapboxToken: import.meta.env.VITE_MAPBOX_TOKEN,
  posthogHost: import.meta.env.VITE_POSTHOG_HOST,
  posthogKey: import.meta.env.VITE_POSTHOG_KEY,
  sentryDsn: import.meta.env.VITE_SENTRY_DSN,
} satisfies Env;

export default { entity, env };
