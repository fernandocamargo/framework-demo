import { delay, http, HttpResponse, passthrough } from "msw";
import type { HttpResponseResolver } from "msw";

import type { RESPONSES } from "./config/constants.ts";
import { refuse } from "./unhandled.ts";

export const isAssetHost = (hostname: string) =>
  hostname === "placehold.co" || hostname === "tiles.openfreemap.org";

export const blockExternal = ({ request }: { request: Request }) => {
  const target = new URL(request.url);

  if (target.origin === globalThis.location?.origin) return;

  return isAssetHost(target.hostname) ? passthrough() : HttpResponse.error();
};

export const emptyResponse = (target: URL) => {
  const { hostname, pathname, searchParams } = target;

  if (hostname === "countries.trevorblades.com")
    return { data: { countries: [] } };

  if (
    hostname === "www.seismicportal.eu" &&
    pathname === "/fdsnws/event/1/query"
  )
    return searchParams.has("eventid")
      ? { properties: { origins: { features: [] } } }
      : { features: [] };

  if (hostname === "api.frankfurter.dev")
    return pathname === "/v2/rates" ? [] : { rates: {} };

  if (hostname !== "dummyjson.com") return;

  if (pathname === "/products/categories") return [];

  if (
    searchParams.get("select") === "reviews" &&
    pathname.startsWith("/products/")
  )
    return { reviews: [] };

  if (
    pathname === "/products" ||
    pathname === "/products/search" ||
    pathname.startsWith("/products/category/")
  )
    return { products: [], total: 0 };

  if (pathname === "/carts") return { carts: [], total: 0 };

  if (pathname === "/users") return { total: 0, users: [] };
};

export const respond = async (
  mode: (typeof RESPONSES)[number],
  { request }: Parameters<HttpResponseResolver>[0],
) => {
  const target = new URL(request.url);

  if (
    target.origin === globalThis.location?.origin ||
    isAssetHost(target.hostname)
  )
    return;

  switch (mode) {
    case "empty": {
      const body = emptyResponse(target);

      return body === undefined ? undefined : HttpResponse.json(body);
    }

    case "error":
      return HttpResponse.json(
        { message: "Simulated service failure." },
        { status: 503 },
      );
    case "slow":
      await delay(3000);

      return;
    case "typical":
      return;
    case "unauthorized":
      return HttpResponse.json(
        { message: "Session expired." },
        { status: 401 },
      );
  }
};

export const responseHandlers = (mode: (typeof RESPONSES)[number]) =>
  mode === "typical" ? [] : [http.all("*", respond.bind(undefined, mode))];

export const start = async () => {
  const { setupWorker } = await import("msw/browser");
  const worker = setupWorker(http.all("*", blockExternal));

  await worker.start({
    onUnhandledFrame: refuse,
    quiet: true,
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
  });

  return worker;
};
