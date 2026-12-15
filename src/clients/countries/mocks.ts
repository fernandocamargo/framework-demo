import { http, HttpResponse } from "msw";

import { BASE_URL } from "./constants.ts";
import { directory } from "./fixtures.ts";

export const read = () => HttpResponse.json(directory);

export default [
  http.get(BASE_URL, read),
  http.get(`${BASE_URL}/`, read),
  http.post(BASE_URL, read),
  http.post(`${BASE_URL}/`, read),
];
