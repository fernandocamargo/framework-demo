import { OpenFeature } from "@openfeature/web-sdk";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, matchRoutes } from "react-router";
import type { RouteObject } from "react-router";

import { people } from "@/clients/dummyjson/auth";
import { ready } from "@/clients/flags";
import Row from "@/components/app/routes/products/components/product-row";
import { find } from "@/components/app/routes/products/components/product-row/mocks";
import { FrameworkRouter } from "@/components/root";
import type { Wire } from "@/helpers/http/types";
import { queries } from "framework/testing";

export const reply = async (url: string) => {
  const { pathname } = new URL(url);

  if (pathname.endsWith("/auth/me")) return Response.json(people[0]);

  throw new Error(`Unexpected request: ${pathname}`);
};

export const Products = () => (
  <ul aria-label="Products">
    <Row product={find(0)} />
  </ul>
);

export const reset = () => {
  cleanup();
  queries.clear();
  sessionStorage.clear();
  vi.unstubAllGlobals();
};

afterEach(reset);

export const create = (routes: RouteObject[]) => {
  const product = matchRoutes(routes, "/products")?.at(-1)?.route;

  if (!product) throw new Error("Root must declare the products route");

  // Inject the row view through React Router so this scope test does not load the unrelated detail modules.
  Object.assign(product, { element: <Products />, lazy: undefined });

  return createMemoryRouter(routes, { initialEntries: ["/products"] });
};

export const show = async () => {
  render(<FrameworkRouter createRouter={create} root={{}} />);
  await import("@/../framework/runtime/flag-provider");
};

test("Root's shared products route gives its row the lazy SDK provider", async () => {
  await ready;
  vi.stubGlobal("fetch", vi.fn<Wire>().mockImplementation(reply));
  await act(show);
  await screen.findByRole("list", { name: "Products" });
  expect(
    await screen.findByRole("button", { name: "Add one to stock" }),
  ).toBeTruthy();
  await waitFor(() => expect(queries.isFetching()).toBe(0));
  expect(OpenFeature.getContext().role).toBe("admin");
});
