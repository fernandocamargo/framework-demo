export type SocketState = {
  closed: boolean;
  socket: null | WebSocket;
  timer: null | ReturnType<typeof setTimeout>;
};
