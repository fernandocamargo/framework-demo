import { QUERY, TIMEOUT } from "./constants";
import { isDirectory } from "./helpers/validation";
import type { Place } from "./types";

export const byCurrency =
  ({
    clients: {
      countries: { get },
    },
  }) =>
  async () => {
    const {
      data: { countries: places },
    } = await get("/", isDirectory, {
      query: { query: QUERY },
      signal: AbortSignal.timeout(TIMEOUT),
    });

    const groups = new Map<string, Place[]>();

    for (const place of places)
      for (const currency of place.currencies) {
        if (!currency) continue;
        const group = groups.get(currency);

        if (group) group.push(place);
        else groups.set(currency, [place]);
      }

    return groups;
  };
