import { http, HttpResponse } from "msw";

import { BASE_URL, RATES_PATH } from "./constants.ts";
import { rates } from "./fixtures.ts";

export const read = () => HttpResponse.json(rates);

export default [http.get(`${BASE_URL}${RATES_PATH}`, read)];
