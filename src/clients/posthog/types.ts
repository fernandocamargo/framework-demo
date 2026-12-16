import type { PostHog } from "posthog-js/dist/module.slim.no-external";

export type PostHogClient = Pick<
  PostHog,
  "capture" | "captureException" | "init"
>;

export type PostHogLoader = () => Promise<PostHogClient>;

export type PostHogState = {
  ready: Promise<PostHogClient> | undefined;
};
