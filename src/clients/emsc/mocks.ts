import { http, HttpResponse, ws } from "msw";
import type { WebSocketHandlerConnection } from "msw";

import { BASE_URL, EVENTS_PATH, SOCKET_URL } from "./constants.ts";
import { catalogue, describe, update } from "./fixtures.ts";

export const read = ({ request }: { request: Request }) => {
  const identifier = new URL(request.url).searchParams.get("eventid");

  return HttpResponse.json(identifier ? describe(identifier) : catalogue);
};

export const connect = ({ client }: WebSocketHandlerConnection) =>
  client.send(JSON.stringify(update));

export default [
  http.get(`${BASE_URL}${EVENTS_PATH}`, read),
  ws.link(SOCKET_URL).addEventListener("connection", connect),
];
