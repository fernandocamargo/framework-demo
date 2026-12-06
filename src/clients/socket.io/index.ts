import { io } from "socket.io-client";

export default ({ environment: { SOCKET_IO_URL } }) =>
  io(SOCKET_IO_URL, { transports: ["websocket"] });
