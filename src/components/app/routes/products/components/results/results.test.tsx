import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { getResponse } from "msw";
import { I18nProvider } from "react-aria-components";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { BASE_URL } from "@/clients/dummyjson/constants";
import handlers from "@/clients/dummyjson/mocks";
import Results from "@/components/app/routes/products/components/results";
import mocks from "@/components/app/routes/products/components/results/mocks";
import { createHttp } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import {
  Clients,
  Interim,
  queries,
  QueryClientProvider,
  Session,
} from "framework/testing";

export const intercept: Wire = async (address, init) => {
  const response = await getResponse(handlers, new Request(address, init));

  if (!response) throw new Error(`Missing catalogue fixture: ${address}`);

  return response;
};

export async function show(entry: string, interim = false) {
  sessionStorage.setItem("dummyjson:guest", "true");
  const wire = vi.fn<Wire>().mockImplementation(intercept);
  const clients = { dummyjson: createHttp({ baseUrl: BASE_URL, wire }) };

  const router = createMemoryRouter(
    [
      {
        element: <Results {...mocks.filteredProducts} />,
        path: "/products",
      },
    ],
    { initialEntries: [entry] },
  );

  const shown = render(
    <QueryClientProvider client={queries}>
      <Session>
        <Clients value={clients}>
          <I18nProvider locale="en">
            <Interim value={interim}>
              <RouterProvider router={router} />
            </Interim>
          </I18nProvider>
        </Clients>
      </Session>
    </QueryClientProvider>,
  );

  if (!interim) await screen.findByRole("status");
  else
    await waitFor(() =>
      expect(shown.container.querySelector("search form")).not.toBeNull(),
    );

  return { ...shown, router, wire };
}

export const reset = () => {
  cleanup();
  queries.clear();
  sessionStorage.clear();
};

afterEach(reset);

export async function verifyFilters() {
  const { router, wire } = await show(
    "/products?q=lamp&category=lighting&sort=price:desc",
  );

  expect(screen.getByRole("status").textContent).toBe(
    "3 products matching “lamp” in Lighting",
  );
  expect(screen.getByRole("combobox", { name: "Category" })).toHaveProperty(
    "value",
    "lighting",
  );
  expect(screen.getByRole("combobox", { name: "Sort" })).toHaveProperty(
    "value",
    "price:desc",
  );
  const search = screen.getByRole("searchbox", { name: "Search products" });
  const form = search.closest("form");

  if (!form) throw new Error("Missing catalogue filters form.");

  fireEvent.change(search, { target: { value: "brass" } });
  fireEvent.submit(form);
  await waitFor(() =>
    expect(
      Object.fromEntries(new URLSearchParams(router.state.location.search)),
    ).toEqual({ category: "lighting", q: "brass", sort: "price:desc" }),
  );
  expect(wire.mock.calls).toHaveLength(1);
}

test(
  "the results preserve the category name and filter address without another categories request",
  verifyFilters,
);

export async function verifyInterim() {
  const { container, wire } = await show(
    "/products?q=lamp&category=lighting&sort=price:desc",
    true,
  );

  const header = container.querySelector("header");
  const filters = container.querySelector("search");

  expect(header?.textContent).toContain(
    "3 products matching “lamp” in Lighting",
  );
  expect(container.querySelector("hgroup h2")?.textContent).toBe("Products");
  expect(container.querySelector('input[name="q"]')).toHaveProperty(
    "value",
    "lamp",
  );
  expect(container.querySelector('select[name="category"]')).toHaveProperty(
    "value",
    "lighting",
  );

  for (const root of [header, filters]) {
    expect(root?.getAttribute("aria-busy")).toBe("true");
    expect(root?.getAttribute("aria-hidden")).toBe("true");
    expect(root?.hasAttribute("inert")).toBe(true);
  }

  expect(screen.queryByRole("searchbox")).toBeNull();
  expect(wire).not.toHaveBeenCalled();
  expect(queries.getQueryCache().getAll().filter(isRead)).toHaveLength(0);
}

export const isRead = ({ queryKey }: { queryKey: readonly unknown[] }) =>
  queryKey[1] === "read";

test(
  "interim results retain the header and filters without reading or caching service mocks",
  verifyInterim,
);
