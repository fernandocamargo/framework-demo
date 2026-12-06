import type { Page } from "@playwright/test";

import { BASE_URL as COUNTRIES_URL } from "../../src/clients/countries/constants.ts";
import { directory } from "../../src/clients/countries/fixtures.ts";
import {
  BASE_URL,
  RATES_PATH,
} from "../../src/clients/frankfurter/constants.ts";
import { rates } from "../../src/clients/frankfurter/fixtures.ts";
import { KRAKEN_SOCKET } from "../../src/clients/kraken/constants.ts";
import { mockSession } from "./session.ts";

export const mockReport = async (page: Page) => {
  await mockSession(page);
  const headers = { "access-control-allow-origin": "*" };

  await page.routeWebSocket(KRAKEN_SOCKET, () => {});
  await page.route(
    (url) => url.origin === BASE_URL && url.pathname === RATES_PATH,
    (route) => route.fulfill({ headers, json: rates }),
  );
  await page.route(
    (url) => url.origin === COUNTRIES_URL,
    (route) => route.fulfill({ headers, json: directory }),
  );
};
