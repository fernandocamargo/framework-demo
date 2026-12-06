import { iterate } from "@/helpers/feed";

import { watch as follow } from "./helpers/feed";

export const watch =
  ({
    clients: {
      kraken: { subscribe },
    },
  }) =>
  (signal: AbortSignal) =>
    iterate(follow(subscribe), signal);
