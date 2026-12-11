import { watch as follow } from "./helpers/feed";

export const watch =
  ({
    clients: {
      kraken: { subscribe },
    },
  }) =>
  (signal: AbortSignal) =>
    follow(subscribe, signal);
