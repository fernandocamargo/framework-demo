import { MqttClient } from "mqtt";
import { Buffer } from "node:buffer";
import { expect, test, vi } from "vitest";

import { failures, toasts } from "framework";
import type { Failure } from "framework";

import { HSL_SOCKET, TRAM_TOPIC } from "./constants";
import create from "./index";

export const publish = (connection: MqttClient, text: string) => {
  const payload = Buffer.from(text);
  connection.emit("message", TRAM_TOPIC, payload, {
    cmd: "publish",
    dup: false,
    payload,
    qos: 0,
    retain: false,
    topic: TRAM_TOPIC,
  });
};

export async function verifyStoppedBeforeLoad() {
  const connect = vi.spyOn(MqttClient.prototype, "connect").mockReturnThis();
  const stop = create().subscribe(vi.fn<(text: string) => void>());

  try {
    stop();
    await vi.dynamicImportSettled();
    expect(connect).not.toHaveBeenCalled();
  } finally {
    connect.mockRestore();
  }
}

export async function verifyStoppedAfterConnection() {
  const connect = vi.spyOn(MqttClient.prototype, "connect").mockReturnThis();

  const subscribe = vi
    .spyOn(MqttClient.prototype, "subscribe")
    .mockReturnThis();

  const end = vi.spyOn(MqttClient.prototype, "end").mockReturnThis();
  const receive = vi.fn<(text: string) => void>();
  const stop = create().subscribe(receive);

  try {
    await vi.dynamicImportSettled();
    expect(connect).toHaveBeenCalledTimes(1);
    const [result] = connect.mock.results;

    if (result?.type !== "return") throw new Error("Expected a connection.");

    const connection = result.value;

    expect(connection.options).toMatchObject({
      host: new URL(HSL_SOCKET).hostname,
      reconnectPeriod: 5000,
      timerVariant: "native",
    });
    expect(subscribe).toHaveBeenCalledExactlyOnceWith(TRAM_TOPIC);
    expect(end).not.toHaveBeenCalled();
    publish(connection, "before");
    expect(receive).toHaveBeenCalledExactlyOnceWith("before");

    const received = vi.fn<(event: Failure) => void>();
    failures.addEventListener("failure", received);

    try {
      const brokerError = new Error("MQTT refused");
      connection.emit("error", brokerError);
      expect(received).toHaveBeenCalledTimes(1);
      expect(received.mock.calls[0]?.[0].detail).toMatchObject({
        error: brokerError,
        folder: "clients/hsl",
        handled: true,
        inline: true,
        source: "mqtt",
        surface: "read",
      });
      expect(toasts.visibleToasts).toHaveLength(0);
    } finally {
      failures.removeEventListener("failure", received);
      toasts.clear();
    }

    stop();
    expect(end).toHaveBeenCalledExactlyOnceWith(true);
    publish(connection, "after");
    expect(receive).toHaveBeenCalledTimes(1);
  } finally {
    stop();
    connect.mockRestore();
    subscribe.mockRestore();
    end.mockRestore();
  }
}

test(
  "stopping before MQTT loads creates no connection",
  verifyStoppedBeforeLoad,
);

test(
  "stopping after MQTT connects ends it and blocks later messages",
  verifyStoppedAfterConnection,
);
