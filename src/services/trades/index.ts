import { open } from "./helpers/lazy";

export const watch =
  ({
    clients: {
      kraken: { subscribe },
    },
  }) =>
  (signal: AbortSignal) =>
    open(subscribe, signal);
