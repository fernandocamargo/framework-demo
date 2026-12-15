import { start as startWorker } from "@everything-dies/death-by-a-thousand-cuts/storybook/browser";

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

export const network = {
  emptyResponse,
  passthroughHosts: ["placehold.co", "tiles.openfreemap.org"],
};

export const start = () => startWorker(network);
