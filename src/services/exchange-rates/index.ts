import { RATES_PATH } from "@/clients/frankfurter/constants";

import { BASE, DAYS, QUOTES } from "./constants";
import { isSeries } from "./helpers/validation";

export const weekly =
  ({
    clients: {
      frankfurter: { get },
    },
  }) =>
  async () => {
    const today = new Date();
    const first = new Date(today);
    first.setUTCDate(today.getUTCDate() - DAYS + 1);

    return get(RATES_PATH, isSeries, {
      query: {
        base: BASE,
        from: first.toISOString().slice(0, 10),
        quotes: QUOTES.join(","),
        to: today.toISOString().slice(0, 10),
      },
    });
  };
