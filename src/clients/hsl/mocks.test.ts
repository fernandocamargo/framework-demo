import { setupServer } from "msw/node";
import { firstValueFrom, fromEvent, take, toArray } from "rxjs";

import { HSL_SOCKET } from "./constants.ts";
import { acknowledge, connected, pong, publish } from "./fixtures.ts";
import handlers from "./mocks.ts";

export const decode = ({ data }: MessageEvent<ArrayBuffer>) => {
  return [...new Uint8Array(data)];
};

export async function verify() {
  const server = setupServer(...handlers);
  server.listen({ onUnhandledFrame: "error" });
  const socket = new WebSocket(HSL_SOCKET);
  socket.binaryType = "arraybuffer";

  try {
    await firstValueFrom(fromEvent(socket, "open"));

    const connection = firstValueFrom(
      fromEvent<MessageEvent<ArrayBuffer>>(socket, "message"),
    );

    socket.send(new Uint8Array([0x10]));
    expect(decode(await connection)).toEqual([...connected]);

    const heartbeat = firstValueFrom(
      fromEvent<MessageEvent<ArrayBuffer>>(socket, "message"),
    );

    socket.send(new Uint8Array([0xc0]));
    expect(decode(await heartbeat)).toEqual([...pong]);

    const subscription = firstValueFrom(
      fromEvent<MessageEvent<ArrayBuffer>>(socket, "message").pipe(
        take(2),
        toArray(),
      ),
    );

    const packet = new Uint8Array([0x82, 2, 0x12, 0x34]);
    socket.send(packet);
    expect((await subscription).map(decode)).toEqual([
      [...acknowledge(packet)],
      [...publish],
    ]);
  } finally {
    socket.close();
    server.close();
  }
}

test(
  "the Helsinki handlers acknowledge MQTT connection, heartbeat and subscription before publishing the e2e position",
  verify,
);
