import { createHttp } from "@/helpers/http";

import { BASE_URL, SOCKET_URL } from "./constants";

export default () => ({
  ...createHttp({ baseUrl: BASE_URL, wire: fetch }),
  connect: () => new WebSocket(SOCKET_URL),
});
