import { BASE } from "@/services/exchange-rates/constants";

import { hasPlaces, summarize as summarizePlaces } from "./helpers/places";
import { describe, describeMove, gained, percent } from "./helpers/quotes";
import { summarize } from "./helpers/summary";

export default ({
  description,
  intl: { formatDate, formatDisplayName, formatList, formatNumber, locale },
  rateSource,
  routes: {
    data: { places, rates },
  },
}) => {
  const { asOf, days, moves, rows } = summarize(rates);
  const lead = moves[0];
  const gains = moves.filter(gained).length;
  const losses = moves.length - gains;

  const direction = lead && (lead.change > 0 ? "up" : "down");

  return {
    asOf,
    dated: asOf ? formatDate(asOf, { dateStyle: "long", timeZone: "UTC" }) : "",
    description,
    figures: asOf
      ? [
          { key: "base" as const, text: BASE, value: BASE },
          {
            key: "currencies" as const,
            text: formatNumber(rows.length),
            value: rows.length,
          },
          { key: "days" as const, text: formatNumber(days), value: days },
          { key: "gains" as const, text: formatNumber(gains), value: gains },
          { key: "losses" as const, text: formatNumber(losses), value: losses },
        ]
      : [],
    headline: {
      change: percent(formatNumber, Math.abs(lead?.change ?? 0), "auto"),
      currency: lead?.code ?? "",
      kind: direction ?? (rows.length ? "steady" : "empty"),
    },
    locations: rows
      .map(
        summarizePlaces.bind(undefined, places, {
          formatDisplayName,
          formatList,
          locale,
        }),
      )
      .filter(hasPlaces),
    moves: moves.slice(0, 3).map(describeMove.bind(undefined, formatNumber)),
    placesAvailable: places !== undefined,
    rateSource,
    rows: rows.map(describe.bind(undefined, formatDisplayName, formatNumber)),
  };
};
