import type { Mocks } from "framework";

import type { Props } from "./types";

export const ignore = () => undefined;

export default {
  longMessage: {
    message:
      "Inventory could not be loaded. Check your connection and try again. Your changes remain available.",
    onRetry: ignore,
    retryLabel: "Try again",
  },
  typical: {
    message: "Inventory could not be loaded.",
    onRetry: ignore,
    retryLabel: "Try again",
  },
} satisfies Mocks<Props>;
