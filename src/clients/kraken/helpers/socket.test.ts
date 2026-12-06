import {
  focusManager,
  QueryClient,
  QueryObserver,
} from "@tanstack/react-query";
import type { QueryFunctionContext } from "@tanstack/react-query";
import { waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import create from "@/clients/kraken/index";
import { watch } from "@/services/trades";
import { make } from "framework/testing";
import { read } from "framework/testing";

export class Socket {
  close = vi.fn<() => void>();
  onclose: WebSocket["onclose"] = null;
  onerror: WebSocket["onerror"] = null;
  onmessage: WebSocket["onmessage"] = null;
  onopen: ((event: Event) => void) | null = null;
  readyState = 1;
  send = vi.fn<() => void>();
}

export const ignore = () => undefined;

export const expectOpened = (construct: ReturnType<typeof vi.fn>) =>
  expect(construct).toHaveBeenCalledTimes(1);

export const expectClosed = (socket: Socket) =>
  expect(socket.close).toHaveBeenCalled();

export const open = (signal: AbortSignal) =>
  make(watch, { clients: { kraken: create() } })(signal);

export const load = ({ signal }: QueryFunctionContext) =>
  Promise.resolve(open(signal));

export async function verify() {
  const construct = vi.fn<typeof Socket>(Socket);
  vi.stubGlobal("WebSocket", construct);
  const client = new QueryClient();
  const observer = new QueryObserver(client, read(["kraken-socket"], load));
  client.mount();
  const stop = observer.subscribe(ignore);

  try {
    await waitFor(expectOpened.bind(undefined, construct));
    const socket = construct.mock.instances[0];

    if (!socket) throw new Error("Expected a socket connection.");
    expect(socket.onopen).toBeTypeOf("function");
    socket.onopen?.(new Event("open"));
    expect(socket.send).toHaveBeenCalledWith(
      expect.stringContaining('"subscribe"'),
    );
    await waitFor(expectReady.bind(undefined, observer));
    focusManager.setFocused(false);
    focusManager.setFocused(true);
    await Promise.resolve();
    expect(construct).toHaveBeenCalledTimes(1);
    expect(socket.close).not.toHaveBeenCalled();
    stop();
    await waitFor(expectClosed.bind(undefined, socket));
  } finally {
    stop();
    client.unmount();
    client.clear();
    vi.unstubAllGlobals();
    focusManager.setFocused(undefined);
  }
}

export const expectReady = (
  observer: Pick<QueryObserver, "getCurrentResult">,
) => expect(observer.getCurrentResult().data).toEqual([]);

test(
  "query cancellation closes the Kraken socket while focus keeps it open",
  verify,
);
