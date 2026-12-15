import { QueryObserver } from "@tanstack/react-query";
import type { QueryKey } from "@tanstack/react-query";
import { getResponse } from "msw";

import { BASE_URL } from "@/clients/dummyjson/constants";
import handlers from "@/clients/dummyjson/mocks";
import catalogue from "@/components/app/routes/products/async";
import choices from "@/components/app/routes/products/components/results/async";
import detail from "@/components/app/routes/products/routes/:id/components/detail/async";
import ratings from "@/components/app/routes/products/routes/:id/components/reviews/async";
import { read as load } from "@/components/app/routes/products/routes/:id/routes/delete/async";
import editor from "@/components/app/routes/products/routes/:id/routes/edit/async";
import categories from "@/components/app/routes/products/routes/:id/routes/edit/components/category/async";
import stock from "@/components/app/routes/stock/async";
import { createHttp } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import { make, queries } from "framework/testing";

import {
  create,
  get,
  inventory,
  categories as readCategories,
  remove,
  reviews,
  search,
  sellOut,
  setPrice,
  setStock,
  update,
} from "./index";
import type { Category, Page, Update } from "./types";
import { writes } from "./writes";

export const key = (path: string): QueryKey => ["framework", "read", path];

export const intercept: Wire = async (address, init) => {
  const response = await getResponse(handlers, new Request(address, init));

  if (!response) throw new Error(`Missing product fixture: ${address}`);

  return response;
};

export const connect = (wire: Wire) => {
  const clients = { dummyjson: createHttp({ baseUrl: BASE_URL, wire }) };

  return {
    categories: make(readCategories, { clients }),
    create: make(create, { clients }),
    get: make(get, { clients }),
    inventory: make(inventory, { clients }),
    remove: make(remove, { clients }),
    reviews: make(reviews, { clients }),
    search: make(search, { clients }),
    sellOut: make(sellOut, {}),
    setPrice: make(setPrice, { clients }),
    setStock: make(setStock, { clients }),
    update: make(update, { clients }),
  };
};

export const ignore = () => undefined;

export const observe = <Answer>(path: string, queryFn: () => Promise<Answer>) =>
  new QueryObserver(queries, {
    queryFn,
    queryKey: key(path),
    retry: false,
  }).subscribe(ignore);

export const stop = (unsubscribe: () => void) => unsubscribe();

export const describe = ([address, { method }]: Parameters<Wire>) =>
  `${method} ${new URL(address).pathname}`;

export const isUpdating = ({ operation }: { operation: unknown }) =>
  operation === update;

export async function verifySignals() {
  const products = connect(intercept);
  const readSearch = vi.spyOn(products, "search");
  const readCategories = vi.spyOn(products, "categories");
  const readInventory = vi.spyOn(products, "inventory");
  const readDetail = vi.spyOn(products, "get");
  const readReviews = vi.spyOn(products, "reviews");
  const signal = new AbortController().signal;
  const services = { products };

  await make(catalogue, { search: { q: "lamp" }, services, signal });
  await make(choices, { services, signal });
  await make(stock, { services, signal });
  await make(detail, { params: { id: "1" }, services, signal });
  await make(ratings, { params: { id: "1" }, services, signal });
  await make(editor, { params: { id: "1" }, services, signal });
  await make(categories, { services, signal });

  expect(readSearch).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ q: "lamp" }),
    signal,
  );
  expect(readSearch.mock.calls[0]?.[1]).toBe(signal);
  expect(readCategories).toHaveBeenCalledTimes(3);

  for (const [received] of readCategories.mock.calls)
    expect(received).toBe(signal);

  expect(readInventory).toHaveBeenCalledExactlyOnceWith(signal);
  expect(readInventory.mock.calls[0]?.[0]).toBe(signal);
  expect(make(load, { services })).toBe(readDetail);
  expect(readDetail).toHaveBeenCalledTimes(2);

  for (const [, received] of readDetail.mock.calls)
    expect(received).toBe(signal);

  expect(readReviews).toHaveBeenCalledExactlyOnceWith(1, signal);
  expect(readReviews.mock.calls[0]?.[1]).toBe(signal);
}

test(
  "Products, Stock and the product routes give every read the signal",
  verifySignals,
);

export async function verifyReads() {
  const wire = vi.fn<Wire>().mockImplementation(intercept);
  const products = connect(wire);
  const services = { products };

  const subscriptions = [
    observe("components/app/routes/products", () =>
      make<Promise<Page>, Parameters<typeof catalogue>[0]>(catalogue, {
        search: {},
        services,
      }),
    ),
    observe("components/app/routes/products/components/results", () =>
      make<Promise<Category[]>, Parameters<typeof choices>[0]>(choices, {
        services,
      }),
    ),
    observe("components/app/routes/products/routes/:id/routes/edit", () =>
      make(editor, { params: { id: "1" }, services }),
    ),
    observe(
      "components/app/routes/products/routes/:id/routes/edit/components/category",
      () =>
        make<Promise<Category[]>, Parameters<typeof categories>[0]>(
          categories,
          { services },
        ),
    ),
  ];

  try {
    await vi.waitFor(() => expect(queries.isFetching()).toBe(0));
    wire.mockClear();
    const descriptor = writes().find(isUpdating);

    if (!descriptor) throw new Error("Missing editor write declaration.");

    const changes: Update = {
      brand: "North",
      category: "lighting",
      description: "Updated lamp",
      id: 1,
      price: 42,
      stock: 7,
      title: "Changed lamp",
    };

    expect(descriptor.reads.map(({ operation }) => operation)).toEqual([
      search,
      get,
    ]);
    await products.update(changes);
    await Promise.all([
      queries.invalidateQueries({
        queryKey: key("components/app/routes/products"),
      }),
      queries.invalidateQueries({
        queryKey: key("components/app/routes/products/routes/:id/routes/edit"),
      }),
    ]);
    expect(wire.mock.calls.map(describe).sort()).toEqual([
      "GET /products",
      "GET /products/1",
      "PATCH /products/1",
    ]);
    expect(
      queries.getQueryState(
        key("components/app/routes/products/components/results"),
      )?.isInvalidated,
    ).toBe(false);
    expect(
      queries.getQueryState(
        key(
          "components/app/routes/products/routes/:id/routes/edit/components/category",
        ),
      )?.isInvalidated,
    ).toBe(false);
  } finally {
    subscriptions.forEach(stop);
    queries.clear();
  }
}

test(
  "one editor PATCH refetches search and detail and leaves both category reads unchanged",
  verifyReads,
);
