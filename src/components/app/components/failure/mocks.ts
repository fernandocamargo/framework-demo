import type { Mocks } from "framework";

import type { Props } from "./types";

export const ignore = () => undefined;

export default {
  longMessage: {
    message:
      "Check your connection and try again. Your changes remain available.",
    onRetry: ignore,
    retryLabel: "Try again",
    title: "The inventory could not be read.",
  },
  typical: {
    message: "Check your connection, then try again.",
    onRetry: ignore,
    retryLabel: "Try again",
    title: "The inventory could not be read.",
  },
} satisfies Mocks<Props>;
