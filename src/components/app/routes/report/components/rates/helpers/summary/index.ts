import type { Rate } from "@/services/exchange-rates/types";

import {
  compare,
  compareMoves,
  moved,
  summarize as summarizeObservations,
} from "./rows";

export function summarize(rates: readonly Rate[]) {
  const groups = new Map<string, Rate[]>();
  const days = new Set<string>();

  for (const observation of rates) {
    const group = groups.get(observation.quote);

    if (group) group.push(observation);
    else groups.set(observation.quote, [observation]);
    days.add(observation.date);
  }

  const rows = Array.from(groups, summarizeObservations).sort(compare);

  const moves = rows.filter(moved).sort(compareMoves);

  return { asOf: [...days].sort().at(-1), days: days.size, moves, rows };
}
