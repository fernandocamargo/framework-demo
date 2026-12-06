import type { Page } from "@playwright/test";
import { Buffer } from "node:buffer";

import { HSL_SOCKET } from "../../src/clients/hsl/constants.ts";
import {
  acknowledge,
  connected,
  pong,
  publish,
} from "../../src/clients/hsl/fixtures.ts";
import { mockSession } from "./session.ts";

export const mockTrams = async (page: Page) => {
  await mockSession(page);
  const feed = { closed: false, subscriptions: 0 };

  await page.routeWebSocket(HSL_SOCKET, (route) => {
    route.onClose(() => {
      feed.closed = true;
    });
    route.onMessage((packet) => {
      if (!Buffer.isBuffer(packet)) return;

      if (packet[0] === 0x10) route.send(Buffer.from(connected));

      if (packet[0] === 0xc0) route.send(Buffer.from(pong));

      if (packet[0] !== 0x82) return;

      route.send(Buffer.from(acknowledge(packet)));

      route.send(Buffer.from(publish));
      feed.subscriptions++;
    });
  });

  return feed;
};
