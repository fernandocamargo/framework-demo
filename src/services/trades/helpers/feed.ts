import {
  bufferTime,
  filter,
  fromEventPattern,
  map,
  scan,
  startWith,
} from "rxjs";

import { message } from "@/helpers/message";
import { TRADE_BATCH_MS, TRADE_LIMIT } from "@/services/trades/constants";
import type { Trade, TradePayload } from "@/services/trades/types";

import { isTrade } from "./validation";

export const stop = (
  _receive: (text: string) => void,
  unsubscribe: () => void,
) => unsubscribe();

export const decode = (text: string): Trade[] => {
  const data = message(text);

  return data &&
    "channel" in data &&
    data.channel === "trade" &&
    "data" in data &&
    Array.isArray(data.data)
    ? data.data.filter(isTrade).map(convert)
    : [];
};

export const convert = ({
  price,
  qty,
  side,
  timestamp,
  trade_id,
}: TradePayload): Trade => ({
  id: trade_id,
  price,
  quantity: qty,
  side,
  time: timestamp,
});

export const compare = (first: Trade, second: Trade) => second.id - first.id;

export const idOf = (trade: Trade) => trade.id;

export const has = (id: number, trade: Trade) => trade.id === id;

export const isKept = (keptIds: ReadonlySet<number>, trade: Trade) =>
  keptIds.has(trade.id);

export const isNovel = (
  previous: Trade[],
  trade: Trade,
  index: number,
  trades: Trade[],
) =>
  !previous.some(has.bind(undefined, trade.id)) &&
  trades.findIndex(has.bind(undefined, trade.id)) === index;

export const isArrival = (previous: Trade[], trade: Trade) =>
  !previous.some(has.bind(undefined, trade.id));

export const place = (
  keptIds: ReadonlySet<number>,
  arrivals: Trade[],
  trade: Trade,
) => (keptIds.has(trade.id) ? trade : (arrivals.shift() ?? trade));

export const flatten = (trades: Trade[][]) => trades.flat();

export const hasItems = (trades: Trade[]) => trades.length > 0;

/**
 * Keep the TRADE_LIMIT newest trades while preserving every surviving trade's row slot so new
 * arrivals replace evicted oldest trades in place instead of shifting rows under the reader.
 */
export const collect = (previous: Trade[], incoming: Trade[]): Trade[] => {
  const fresh = incoming.filter(isNovel.bind(undefined, previous));

  if (!fresh.length) return previous;

  const kept = [...previous, ...fresh].sort(compare).slice(0, TRADE_LIMIT);
  const keptIds = new Set(kept.map(idOf));

  if (!previous.some(isKept.bind(undefined, keptIds))) return kept;

  const arrivals = kept.filter(isArrival.bind(undefined, previous));
  const slotted = previous.map(place.bind(undefined, keptIds, arrivals));

  return [...slotted, ...arrivals].slice(0, TRADE_LIMIT);
};

export const stream = (
  subscribe: (receive: (text: string) => void) => () => void,
) =>
  fromEventPattern<string>(subscribe, stop).pipe(
    map(decode),
    bufferTime(TRADE_BATCH_MS),
    map(flatten),
    filter(hasItems),
    scan(collect, []),
  );

export const watch = (
  subscribe: (receive: (text: string) => void) => () => void,
) => stream(subscribe).pipe(startWith([]));
