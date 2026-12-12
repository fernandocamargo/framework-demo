import { defer, filter, repeat, retry, timer } from "rxjs";
import { webSocket } from "rxjs/webSocket";

import {
  KRAKEN_SOCKET,
  RETRY_MS,
  TRADE_SYMBOL,
} from "@/clients/kraken/constants";
import { isText } from "@/helpers/message";
import { report } from "framework";

export const read = ({ data }: MessageEvent<unknown>) => data;

export const describe = () => ({
  method: "subscribe",
  params: { channel: "trade", snapshot: true, symbol: [TRADE_SYMBOL] },
});

export const dismiss = () => ({
  method: "unsubscribe",
  params: { channel: "trade", symbol: [TRADE_SYMBOL] },
});

export const connect = () =>
  webSocket<unknown>({ deserializer: read, url: KRAKEN_SOCKET })
    .multiplex(describe, dismiss, isText)
    .pipe(filter(isText));

export const subscribe = (receive: (text: string) => void) => {
  const subscription = defer(connect)
    .pipe(retry({ delay: reconnect }), repeat({ delay: RETRY_MS }))
    .subscribe(receive);

  return subscription.unsubscribe.bind(subscription);
};

export const reconnect = (cause: unknown) => {
  report(cause, {
    folder: "clients/kraken",
    handled: true,
    inline: true,
    source: "socket",
    surface: "read",
  });

  return timer(RETRY_MS);
};
