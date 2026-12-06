export const position = {
  VP: { desi: "7", lat: 60.172, long: 24.94, oper: 1, tsi: 1, veh: 7 },
};

export const payload = new TextEncoder().encode(JSON.stringify(position));

export const publish = new Uint8Array([
  0x30,
  payload.length + 3,
  0,
  1,
  0x74,
  ...payload,
]);

export const connected = new Uint8Array([0x20, 2, 0, 0]);
export const pong = new Uint8Array([0xd0, 0]);

export const acknowledge = (packet: Uint8Array) =>
  new Uint8Array([0x90, 3, packet[2] ?? 0, packet[3] ?? 0, 0]);
