import { createHttp } from "@/helpers/http";
import "@/services/lab/helpers/activity";

export default ({ env: { apiUrl } }) =>
  createHttp({
    authenticate: true,
    baseUrl: new URL(apiUrl, globalThis.location.origin).href.replace(
      /\/$/,
      "",
    ),
    lab: true,
    wire: fetch,
  });
