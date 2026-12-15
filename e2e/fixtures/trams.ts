import type { Page, WebSocketRoute } from "@playwright/test";
import { Buffer } from "node:buffer";

import { HSL_SOCKET } from "../../src/clients/hsl/constants.ts";
import {
  acknowledge,
  connected,
  pong,
  publish,
} from "../../src/clients/hsl/fixtures.ts";
import { mockSession } from "./session.ts";

export const mockTrams = async (page: Page, publishOnSubscribe = true) => {
  await mockSession(page);
  let socket: undefined | WebSocketRoute;
  const send = (packet = publish) => socket?.send(Buffer.from(packet));

  const feed = {
    close: () => socket?.close(),
    closed: false,
    connections: 0,
    send,
    subscriptions: 0,
  };

  await page.routeWebSocket(HSL_SOCKET, (route) => {
    socket = route;
    feed.connections++;
    route.onClose(() => {
      feed.closed = true;
    });
    route.onMessage((packet) => {
      if (!Buffer.isBuffer(packet)) return;

      if (packet[0] === 0x10) route.send(Buffer.from(connected));

      if (packet[0] === 0xc0) route.send(Buffer.from(pong));

      if (packet[0] !== 0x82) return;

      route.send(Buffer.from(acknowledge(packet)));

      if (publishOnSubscribe) send();
      feed.subscriptions++;
    });
  });

  return feed;
};
