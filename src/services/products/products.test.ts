import { getResponse, http, HttpResponse } from "msw";
import type { HttpHandler } from "msw";

import { BASE_URL } from "@/clients/dummyjson/constants";
import {
  categories as categoryFixtures,
  inventory as inventoryFixture,
  products,
  reviews as reviewFixtures,
} from "@/clients/dummyjson/fixtures";
import handlers from "@/clients/dummyjson/mocks";
import { createHttp, HttpError } from "@/helpers/http";
import { make } from "framework/testing";

import { PAGE_SIZE, SELECT_PRODUCTS } from "./constants";
import { categories, get, inventory, reviews, search, setStock } from "./index";
import type { Query } from "./types";

export const intercept = async (
  overrides: HttpHandler[],
  address: string,
  init: RequestInit,
) => {
  const response = await getResponse(
    [...overrides, ...handlers],
    new Request(address, init),
  );

  if (!response) throw new Error(`No fixture handler for ${address}.`);

  return response;
};

export const connect = (...overrides: HttpHandler[]) => ({
  clients: {
    dummyjson: createHttp({
      baseUrl: BASE_URL,
      wire: intercept.bind(undefined, overrides),
    }),
  },
});

export const query: Query = {
  category: "",
  order: "asc",
  page: 1,
  q: "",
  sort: "title",
};

export async function checkSignals() {
  const injection = connect();
  const read = vi.spyOn(injection.clients.dummyjson, "get");
  const signal = new AbortController().signal;

  await make(search, injection)(query, signal);
  await make(search, injection)({ ...query, q: "lamp" }, signal);
  await make(search, injection)({ ...query, category: "lighting" }, signal);
  await make(get, injection)(1, signal);
  await make(reviews, injection)(1, signal);
  await make(inventory, injection)(signal);
  await make(categories, injection)(signal);

  expect(read).toHaveBeenCalledTimes(7);

  for (const [, , options] of read.mock.calls)
    expect(options?.signal).toBe(signal);
}

test("each finite product read gives the client the same signal", checkSignals);

export const reply = (body: Parameters<typeof HttpResponse.json>[0]) =>
  HttpResponse.json(body);

export const create = (index: number) => ({
  ...products[0],
  category: "lights & shades",
  description: "MATCH in the description",
  id: index + 1,
});

export const complete = [...Array.from({ length: 25 }).keys()].map(create);

export const respondPage = async (address: string) => {
  const { pathname, searchParams } = new URL(address);

  expect(pathname).toBe("/products/search");
  expect(Object.fromEntries(searchParams)).toEqual({
    limit: String(PAGE_SIZE),
    order: "desc",
    q: "lamp & desk",
    select: SELECT_PRODUCTS,
    skip: "12",
    sortBy: "price",
  });

  return Response.json({ products: complete.slice(12, 24), total: 25 });
};

export const respondCategory = async (address: string) => {
  const { pathname, searchParams } = new URL(address);

  expect(pathname).toBe("/products/category/lights%20%26%20shades");
  expect(Object.fromEntries(searchParams)).toEqual({
    limit: "0",
    order: "asc",
    select: SELECT_PRODUCTS,
    sortBy: "title",
  });

  return Response.json({ products: complete, total: complete.length });
};

export async function checkCatalogue() {
  const page = await make(search, connect())(query);

  expect(page).toEqual({
    items: [products[4], products[3], products[0], products[1], products[2]],
    page: 1,
    pages: 1,
    total: 5,
  });
  expect(await make(inventory, connect())()).toEqual(inventoryFixture.products);
  expect(await make(categories, connect())()).toEqual(categoryFixtures);
}

export async function checkSearch() {
  const page = await make(
    search,
    connect(),
  )({
    ...query,
    order: "desc",
    q: "lamp",
    sort: "price",
  });

  expect(page.items).toEqual([products[1], products[2], products[0]]);
  expect(page.total).toBe(3);
}

export async function checkPaging() {
  const clients = {
    dummyjson: createHttp({ baseUrl: BASE_URL, wire: respondPage }),
  };

  const page = await make(search, { clients })({
    ...query,
    order: "desc",
    page: 2,
    q: "lamp & desk",
    sort: "price",
  });

  expect(page).toEqual({
    items: complete.slice(12, 24),
    page: 2,
    pages: 3,
    total: 25,
  });
}

export async function checkCategoryPaging() {
  const clients = {
    dummyjson: createHttp({ baseUrl: BASE_URL, wire: respondCategory }),
  };

  const page = await make(search, { clients })({
    ...query,
    category: "lights & shades",
    page: 3,
    q: "match",
  });

  expect(page).toEqual({
    items: complete.slice(24),
    page: 3,
    pages: 3,
    total: 25,
  });
}

export async function checkCategory() {
  const page = await make(
    search,
    connect(),
  )({
    ...query,
    category: "lighting",
    q: "BRASS",
  });

  expect(page.items).toEqual([products[0]]);
  expect(page.total).toBe(1);
}

export async function checkEmpty() {
  expect(await make(search, connect())({ ...query, q: "absent" })).toEqual({
    items: [],
    page: 1,
    pages: 1,
    total: 0,
  });
  expect(await make(search, connect())({ ...query, page: 2 })).toEqual({
    items: [],
    page: 2,
    pages: 1,
    total: 5,
  });
}

export async function checkDetails() {
  expect(await make(get, connect())(1)).toEqual({
    ...products[0],
    images: [products[0]?.thumbnail],
  });
  expect(await make(get, connect())(2)).toMatchObject({ id: 2 });
  expect(await make(reviews, connect())(1)).toEqual(reviewFixtures);
  expect(await make(reviews, connect())(2)).toEqual([]);
}

export async function checkMissing() {
  await expect(make(get, connect())(999)).rejects.toMatchObject({
    name: "HttpError",
    status: 404,
  });
  await expect(make(reviews, connect())(999)).rejects.toMatchObject({
    name: "HttpError",
    status: 404,
  });
}

export async function checkInvalidSearch() {
  const injection = connect(
    http.get(
      `${BASE_URL}/products`,
      reply.bind(undefined, {
        products: [{ ...products[0], rating: "high" }],
        total: 1,
      }),
    ),
  );

  await expect(make(search, injection)(query)).rejects.toThrow(HttpError);
}

export async function checkPartialCategory() {
  const injection = connect(
    http.get(
      `${BASE_URL}/products/category/:category`,
      reply.bind(undefined, {
        products,
        total: 100,
      }),
    ),
  );

  await expect(
    make(search, injection)({ ...query, category: "lighting" }),
  ).rejects.toThrow(HttpError);
}

export async function checkInvalidDetails(field: string) {
  const product = { ...products[0], images: [] };

  const injection = connect(
    http.get(
      `${BASE_URL}/products/1`,
      reply.bind(undefined, {
        ...product,
        [field]: null,
      }),
    ),
  );

  await expect(make(get, injection)(1)).rejects.toThrow(HttpError);
}

export async function checkInvalidReviews(field: string) {
  const injection = connect(
    http.get(
      `${BASE_URL}/products/1`,
      reply.bind(undefined, {
        reviews: [{ ...reviewFixtures[0], [field]: null }],
      }),
    ),
  );

  await expect(make(reviews, injection)(1)).rejects.toThrow(HttpError);
}

export async function checkInvalidCategories() {
  const injection = connect(
    http.get(
      `${BASE_URL}/products/categories`,
      reply.bind(undefined, [{ name: "Lighting", slug: 1 }]),
    ),
  );

  await expect(make(categories, injection)()).rejects.toThrow(HttpError);
}

export const product = {
  category: "lighting",
  id: 1,
  price: 30,
  stock: 0,
  title: "Lamp",
};

export const names = [{ name: "Lighting", slug: "lighting" }];

export const respond = async (address: string) => {
  const { pathname, searchParams } = new URL(address);

  if (pathname === "/products/categories") return Response.json(names);

  expect(pathname).toBe("/products");
  expect(searchParams.get("limit")).toBe("0");
  expect(searchParams.get("select")).toBe("title,category,price,stock");

  return Response.json({ products: [product], total: 1 });
};

export const refuse = async () =>
  Response.json({ products: [{ ...product, stock: "none" }], total: 1 });

export const truncate = async () =>
  Response.json({ products: [product], total: 40 });

export async function checkReads() {
  const clients = {
    dummyjson: createHttp({ baseUrl: "https://dummyjson.com", wire: respond }),
  };

  expect(await make(inventory, { clients })()).toEqual([product]);
  expect(await make(categories, { clients })()).toEqual(names);
}

export async function checkMalformed() {
  const clients = {
    dummyjson: createHttp({ baseUrl: "https://dummyjson.com", wire: refuse }),
  };

  await expect(make(inventory, { clients })()).rejects.toThrow(HttpError);
}

export async function checkPartial() {
  const clients = {
    dummyjson: createHttp({ baseUrl: "https://dummyjson.com", wire: truncate }),
  };

  await expect(make(inventory, { clients })()).rejects.toThrow(HttpError);
}

test(
  "product reads return the remote inventory and category names without overlay fields",
  checkReads,
);

test("an invalid inventory fails at the HTTP boundary", checkMalformed);

test("a partial inventory fails at the HTTP boundary", checkPartial);

test("the catalogue and stock reads use the client fixtures", checkCatalogue);

test("text search preserves the remote sort order", checkSearch);

test("search sends paging, sorting, projection and encoded text", checkPaging);

test(
  "category search filters the complete category before paging",
  checkCategoryPaging,
);

test("category text search matches descriptions without case", checkCategory);

test("empty and out of range pages keep the remote totals", checkEmpty);

test("product details and reviews return their own projections", checkDetails);

test("missing products fail for details and reviews", checkMissing);

test("search rejects malformed products", checkInvalidSearch);

test("category search rejects incomplete results", checkPartialCategory);

test.each([
  "id",
  "title",
  "category",
  "price",
  "stock",
  "brand",
  "description",
  "rating",
  "thumbnail",
  "images",
])("product details reject an invalid %s", checkInvalidDetails);

test.each(["comment", "date", "rating", "reviewerName"])(
  "reviews reject an invalid %s",
  checkInvalidReviews,
);

test("categories reject malformed entries", checkInvalidCategories);

export async function checkWrite() {
  expect(await make(setStock, connect())({ id: 1, stock: 7 })).toMatchObject({
    id: 1,
    stock: 7,
  });
  expect(await make(get, connect())(1)).toMatchObject({ id: 1, stock: 0 });
  await expect(
    make(setStock, connect())({ id: 999, stock: 7 }),
  ).rejects.toMatchObject({ status: 404 });
  await expect(
    make(setStock, connect())({ id: 1, stock: -1 }),
  ).rejects.toMatchObject({ status: 400 });

  const injection = connect(
    http.patch(
      `${BASE_URL}/products/1`,
      reply.bind(undefined, { stock: "bad" }),
    ),
  );

  await expect(make(setStock, injection)({ id: 1, stock: 7 })).rejects.toThrow(
    "Unexpected response for PATCH /products/1.",
  );
}

test(
  "setStock owns its callable, validates the answer and leaves persistence to the server",
  checkWrite,
);

export async function verifyStockFailureMessage() {
  const cause = new Error("The server answered 500.");
  const injection = connect();
  vi.spyOn(injection.clients.dummyjson, "patch").mockRejectedValue(cause);
  const write = make(setStock, injection);

  await expect(
    write({ id: 1, stock: 7 }, "The stock count was not saved. Try again."),
  ).rejects.toMatchObject({
    cause,
    message: "The stock count was not saved. Try again.",
  });
}

test(
  "a stock write preserves its cause and reports the supplied recovery message",
  verifyStockFailureMessage,
);
