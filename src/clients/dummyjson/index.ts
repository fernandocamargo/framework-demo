import { createHttp } from "@/helpers/http";
import "@/services/lab/helpers/activity";

import { BASE_URL } from "./constants";

export default ({ env: { apiUrl } } = { env: { apiUrl: BASE_URL } }) =>
  createHttp({
    authenticate: true,
    baseUrl: new URL(apiUrl, globalThis.location.origin).href.replace(
      /\/$/,
      "",
    ),
    lab: true,
    wire: fetch,
  });
