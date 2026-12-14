import type mqtt from "mqtt";
import type { MqttClient, OnMessageCallback } from "mqtt";

import { report } from "framework";

import { HSL_SOCKET, TRAM_TOPIC } from "./constants";

export const reportError = (cause: unknown) => {
  report(cause, {
    folder: "clients/hsl",
    handled: true,
    inline: true,
    source: "mqtt",
    surface: "read",
  });
};

export const reportLoadError = (cause: unknown) => {
  report(cause, {
    folder: "clients/hsl",
    handled: true,
    inline: true,
    source: "import",
    surface: "resource",
  });
};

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

  // Avoid mqtt.js worker-timers revoking its blob URL before WebKit loads the worker.
  const connection = broker.connect(HSL_SOCKET, {
    reconnectPeriod: 5000,
    timerVariant: "native",
  });

  signal.addEventListener("abort", end.bind(undefined, connection), {
    once: true,
  });
  connection.on("error", reportError);
  connection.subscribe(TRAM_TOPIC);
  connection.on("message", forward.bind(undefined, signal, receive));
};

export const subscribe = (receive: (text: string) => void) => {
  const controller = new AbortController();

  void import("mqtt")
    .then(connect.bind(undefined, controller.signal, receive))
    .catch(reportLoadError);

  return controller.abort.bind(controller, undefined);
};

export default () => ({ subscribe });
