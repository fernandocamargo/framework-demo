import { ws } from "msw";
import type { WebSocketData, WebSocketHandlerConnection } from "msw";

import { HSL_SOCKET } from "./constants.ts";
import { acknowledge, connected, pong, publish } from "./fixtures.ts";

export const reply = async (
  client: WebSocketHandlerConnection["client"],
  { data }: { data: WebSocketData },
) => {
  const packet = new Uint8Array(await new Response(data).arrayBuffer());

  if (packet[0] === 0x10) client.send(connected);

  if (packet[0] === 0xc0) client.send(pong);

  if (packet[0] !== 0x82) return;

  client.send(acknowledge(packet));
  client.send(publish);
};

export const receive = (
  client: WebSocketHandlerConnection["client"],
  event: { data: WebSocketData },
) => {
  void reply(client, event);
};

export const connect = ({ client }: WebSocketHandlerConnection) =>
  client.addEventListener("message", receive.bind(undefined, client));

export default [ws.link(HSL_SOCKET).addEventListener("connection", connect)];
