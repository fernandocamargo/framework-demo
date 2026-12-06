import { ws } from "msw";
import type { WebSocketHandlerConnection } from "msw";

import { KRAKEN_SOCKET } from "./constants.ts";
import { snapshot } from "./fixtures.ts";

export const publish = (client: WebSocketHandlerConnection["client"]) =>
  client.send(JSON.stringify(snapshot));

export const connect = ({ client }: WebSocketHandlerConnection) =>
  client.addEventListener("message", publish.bind(undefined, client));

export default [ws.link(KRAKEN_SOCKET).addEventListener("connection", connect)];
