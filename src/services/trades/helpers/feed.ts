import { message } from "@/helpers/message";
import { TRADE_BATCH_MS, TRADE_LIMIT } from "@/services/trades/constants";
import type { FeedState, Trade, TradePayload } from "@/services/trades/types";

import { isTrade } from "./validation";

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

export const collect = (previous: Trade[], incoming: Trade[]) =>
  [...previous, ...incoming]
    .filter(identify)
    .sort(compare)
    .slice(0, TRADE_LIMIT);

export const receive = (state: FeedState, text: string) => {
  if (state.closed) return;

  const incoming = decode(text);

  if (incoming.length) state.buffer.push(...incoming);
};

export const flush = (
  state: FeedState,
  controller: ReadableStreamDefaultController<Trade[]>,
) => {
  if (state.closed || !state.buffer.length) return;

  state.current = collect(state.current, state.buffer.splice(0));
  controller.enqueue(state.current);
};

export const finish = (
  state: FeedState,
  controller: ReadableStreamDefaultController<Trade[]>,
) => {
  if (state.closed) return;

  state.closed = true;
  clearInterval(state.timer);
  state.stop();
  controller.close();
};

export const start = (
  subscribe: (receive: (text: string) => void) => () => void,
  signal: AbortSignal,
  controller: ReadableStreamDefaultController<Trade[]>,
) => {
  controller.enqueue([]);

  const state: FeedState = {
    buffer: [],
    closed: false,
    current: [],
    stop: ignore,
    timer: setInterval(ignore, TRADE_BATCH_MS),
  };

  clearInterval(state.timer);
  state.stop = subscribe(receive.bind(undefined, state));
  state.timer = setInterval(
    flush.bind(undefined, state, controller),
    TRADE_BATCH_MS,
  );
  signal.addEventListener("abort", finish.bind(undefined, state, controller), {
    once: true,
  });
};

export const ignore = () => undefined;

export async function* watch(
  subscribe: (receive: (text: string) => void) => () => void,
  parent: AbortSignal,
): AsyncGenerator<Trade[]> {
  const lifetime = new AbortController();
  const signal = AbortSignal.any([parent, lifetime.signal]);
  signal.throwIfAborted();

  const stream = new ReadableStream<Trade[]>({
    start: start.bind(undefined, subscribe, signal),
  });

  const reader = stream.getReader();

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) return;

      yield value;
    }
  } finally {
    lifetime.abort();
    reader.releaseLock();
  }
}
