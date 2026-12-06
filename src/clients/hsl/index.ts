import type mqtt from "mqtt";
import type { MqttClient, OnMessageCallback } from "mqtt";

import { HSL_SOCKET, TRAM_TOPIC } from "./constants";

export const forward = (
  signal: AbortSignal,
  receive: (text: string) => void,
  ...[, payload]: Parameters<OnMessageCallback>
) => {
  if (!signal.aborted) receive(payload.toString());
};

export const end = (connection: MqttClient) => {
  connection.end(true);
};

export const connect = (
  signal: AbortSignal,
  receive: (text: string) => void,
  { default: broker }: { default: typeof mqtt },
) => {
  if (signal.aborted) return;

  const connection = broker.connect(HSL_SOCKET, { reconnectPeriod: 5000 });
  signal.addEventListener("abort", end.bind(undefined, connection), {
    once: true,
  });
  connection.subscribe(TRAM_TOPIC);
  connection.on("message", forward.bind(undefined, signal, receive));
};

export const ignore = () => undefined;

export const subscribe = (receive: (text: string) => void) => {
  const controller = new AbortController();

  void import("mqtt")
    .then(connect.bind(undefined, controller.signal, receive))
    .catch(ignore);

  return controller.abort.bind(controller, undefined);
};

export default () => ({ subscribe });
