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

export const identify = (trade: Trade, index: number, trades: Trade[]) =>
  trades.findIndex(has.bind(undefined, trade.id)) === index;

export const has = (id: number, trade: Trade) => trade.id === id;

export const flatten = (trades: Trade[][]) => trades.flat();

export const hasItems = (trades: Trade[]) => trades.length > 0;

export const collect = (previous: Trade[], incoming: Trade[]) =>
  [...previous, ...incoming]
    .filter(identify)
    .sort(compare)
    .slice(0, TRADE_LIMIT);

export const watch = (
  subscribe: (receive: (text: string) => void) => () => void,
) =>
  fromEventPattern<string>(subscribe, stop).pipe(
    map(decode),
    bufferTime(TRADE_BATCH_MS),
    map(flatten),
    filter(hasItems),
    scan(collect, []),
    startWith([]),
  );
