import {
  KRAKEN_SOCKET,
  RETRY_MS,
  TRADE_SYMBOL,
} from "@/clients/kraken/constants";
import type { SocketState } from "@/clients/kraken/types";
import { isText } from "@/helpers/message";
import { report } from "framework";

export const describe = () => ({
  method: "subscribe",
  params: { channel: "trade", snapshot: true, symbol: [TRADE_SYMBOL] },
});

export const dismiss = () => ({
  method: "unsubscribe",
  params: { channel: "trade", symbol: [TRADE_SYMBOL] },
});

export const handleOpen = (socket: WebSocket) => {
  socket.send(JSON.stringify(describe()));
};

export const handleMessage = (
  receive: (text: string) => void,
  { data }: MessageEvent<unknown>,
) => {
  if (isText(data)) receive(data);
};

export const schedule = (
  state: SocketState,
  receive: (text: string) => void,
) => {
  if (state.closed || state.timer !== null) return;

  state.timer = setTimeout(reconnect.bind(undefined, state, receive), RETRY_MS);
};

export const handleError = (
  state: SocketState,
  receive: (text: string) => void,
  cause: Event,
) => {
  if (state.closed) return;

  report(cause);
  schedule(state, receive);
};

export const handleClose = (
  state: SocketState,
  receive: (text: string) => void,
) => {
  if (state.closed) return;

  state.socket = null;
  schedule(state, receive);
};

export const open = (state: SocketState, receive: (text: string) => void) => {
  if (state.closed) return;

  const socket = new WebSocket(KRAKEN_SOCKET);
  state.socket = socket;
  socket.onopen = handleOpen.bind(undefined, socket);
  socket.onmessage = handleMessage.bind(undefined, receive);
  socket.onerror = handleError.bind(undefined, state, receive);
  socket.onclose = handleClose.bind(undefined, state, receive);
};

export const reconnect = (
  state: SocketState,
  receive: (text: string) => void,
) => {
  state.timer = null;
  open(state, receive);
};

export const close = (state: SocketState) => {
  if (state.closed) return;

  state.closed = true;

  if (state.timer !== null) {
    clearTimeout(state.timer);
    state.timer = null;
  }

  const { socket } = state;

  if (!socket) return;

  state.socket = null;
  socket.onopen = null;
  socket.onmessage = null;
  socket.onerror = null;
  socket.onclose = null;

  if (socket.readyState === 1) socket.send(JSON.stringify(dismiss()));

  socket.close();
};

export const subscribe = (receive: (text: string) => void) => {
  const state: SocketState = { closed: false, socket: null, timer: null };
  open(state, receive);

  return close.bind(undefined, state);
};
