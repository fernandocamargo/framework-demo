import { getResponse, http, HttpResponse } from "msw";
import type { HttpHandler } from "msw";

import { BASE_URL } from "@/clients/dummyjson/constants";
import { carts, users } from "@/clients/dummyjson/fixtures";
import handlers from "@/clients/dummyjson/mocks";
import readLedger from "@/components/app/routes/orders/components/ledger/async";
import readRegions from "@/components/app/routes/orders/components/regions/async";
import readDetail from "@/components/app/routes/orders/routes/:id/components/detail/async";
import { createHttp, HttpError } from "@/helpers/http";
import { make } from "framework/testing";

import { REGIONS, SELECT_CARTS, SELECT_USER, UNKNOWN } from "./constants";
import { filter, tally } from "./helpers/regions";
import { get, list } from "./index";
import type { Order } from "./types";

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

export async function checkSignals() {
  const injection = connect();
  const read = vi.spyOn(injection.clients.dummyjson, "get");
  const signal = new AbortController().signal;

  await make(list, injection)(signal);
  await make(get, injection)(1, signal);
  expect(read).toHaveBeenCalledTimes(4);

  for (const [, , options] of read.mock.calls)
    expect(options?.signal).toBe(signal);
}

export async function checkCallerSignals() {
  const injection = connect();

  const orders = {
    get: make(get, injection),
    list: make(list, injection),
  };

  const readList = vi.spyOn(orders, "list");
  const readOrder = vi.spyOn(orders, "get");
  const signal = new AbortController().signal;
  const services = { orders };

  await make(readLedger, { search: {}, services, signal });
  await make(readRegions, { services, signal });
  await make(readDetail, { params: { id: "1" }, services, signal });
  expect(readList).toHaveBeenCalledTimes(2);

  for (const [received] of readList.mock.calls) expect(received).toBe(signal);

  expect(readOrder).toHaveBeenCalledExactlyOnceWith(1, signal);
  expect(readOrder.mock.calls[0]?.[1]).toBe(signal);
}

export async function checkCancelledDetail() {
  const injection = connect();
  const read = vi.spyOn(injection.clients.dummyjson, "get");
  const controller = new AbortController();
  const cart = Promise.withResolvers<unknown>();
  read.mockReturnValueOnce(cart.promise);
  const answer = make(get, injection)(1, controller.signal);
  controller.abort();
  cart.resolve(carts[0]);

  await expect(answer).rejects.toBe(controller.signal.reason);
  expect(read).toHaveBeenCalledTimes(1);
}

test("each finite order read gives the client the same signal", checkSignals);

test("each Orders caller gives its reads the query signal", checkCallerSignals);

test("a cancelled cart starts no customer read", checkCancelledDetail);

export const reply = (body: Parameters<typeof HttpResponse.json>[0]) =>
  HttpResponse.json(body);

export const readIdentifier = (order: Order) => order.id;

export const hasOrders = (region: { orders: number }) => region.orders > 0;

export const readCode = (region: { code: string }) => region.code;

export const order: Order = {
  customer: {
    address: {
      city: "Austin",
      country: "United States",
      postalCode: "78701",
      region: "TX",
      street: "12 Oak Street",
    },
    firstName: "Alex",
    id: 1,
    lastName: "Reed",
  },
  id: 1,
  items: 1,
  quantity: 2,
  total: 54,
};

export const respond = async (address: string) => {
  const { pathname, searchParams } = new URL(address);

  if (pathname === "/carts") {
    expect(Object.fromEntries(searchParams)).toEqual({
      limit: "0",
      select: SELECT_CARTS,
    });

    return Response.json({
      carts: [carts[1], { ...carts[0], id: 3, userId: 999 }, carts[0]],
      total: 3,
    });
  }

  expect(pathname).toBe("/users");
  expect(Object.fromEntries(searchParams)).toEqual({
    limit: "0",
    select: SELECT_USER,
  });

  return Response.json({ total: users.length, users });
};

export async function checkList() {
  const clients = {
    dummyjson: createHttp({ baseUrl: BASE_URL, wire: respond }),
  };

  const orders = await make(list, { clients })();

  expect(orders.map(readIdentifier)).toEqual([1, 2]);
  expect(orders[0]).toEqual(order);
  expect(orders[1]).toMatchObject({
    customer: { address: { region: "WA" }, id: 2 },
    total: 190,
  });
}

export async function checkDetail() {
  expect(await make(get, connect())(1)).toEqual({
    ...order,
    lines: [
      {
        id: 1,
        price: 30,
        quantity: 2,
        thumbnail: "https://placehold.co/240x180?text=Lamp+A",
        title: "Lamp A",
        total: 54,
      },
    ],
  });
  expect(await make(list, connect())()).toMatchObject([order, { id: 2 }]);
}

export async function checkEmpty() {
  const injection = connect(
    http.get(
      `${BASE_URL}/carts`,
      reply.bind(undefined, { carts: [], total: 0 }),
    ),
  );

  expect(await make(list, injection)()).toEqual([]);
}

export async function checkMissing() {
  await expect(make(get, connect())(999)).rejects.toMatchObject({
    name: "HttpError",
    status: 404,
  });
  const injection = connect(http.get(`${BASE_URL}/users/1`, replyMissing));
  await expect(make(get, injection)(1)).rejects.toMatchObject({
    name: "HttpError",
    status: 404,
  });
}

export const replyMissing = () =>
  HttpResponse.json({ message: "User not found." }, { status: 404 });

export async function checkInvalidCart(field: string) {
  const cart = { ...carts[0], [field]: null };

  const injection = connect(
    http.get(
      `${BASE_URL}/carts`,
      reply.bind(undefined, { carts: [cart], total: 1 }),
    ),
    http.get(`${BASE_URL}/carts/1`, reply.bind(undefined, cart)),
  );

  await expect(make(list, injection)()).rejects.toThrow(HttpError);
  await expect(make(get, injection)(1)).rejects.toThrow(HttpError);
}

export async function checkInvalidUser(field: string) {
  const user = { ...users[0], [field]: null };

  const injection = connect(
    http.get(
      `${BASE_URL}/users`,
      reply.bind(undefined, { total: 1, users: [user] }),
    ),
    http.get(`${BASE_URL}/users/1`, reply.bind(undefined, user)),
  );

  await expect(make(list, injection)()).rejects.toThrow(HttpError);
  await expect(make(get, injection)(1)).rejects.toThrow(HttpError);
}

export async function checkInvalidLine(field: string) {
  const injection = connect(
    http.get(
      `${BASE_URL}/carts/1`,
      reply.bind(undefined, {
        ...carts[0],
        products: [{ ...carts[0]?.products[0], [field]: null }],
      }),
    ),
  );

  await expect(make(get, injection)(1)).rejects.toThrow(HttpError);
}

export async function checkInvalidAddress(field: string) {
  const user = {
    ...users[0],
    address: { ...users[0]?.address, [field]: null },
  };

  const injection = connect(
    http.get(
      `${BASE_URL}/users`,
      reply.bind(undefined, { total: 1, users: [user] }),
    ),
    http.get(`${BASE_URL}/users/1`, reply.bind(undefined, user)),
  );

  await expect(make(list, injection)()).rejects.toThrow(HttpError);
  await expect(make(get, injection)(1)).rejects.toThrow(HttpError);
}

export async function checkPartial(path: string) {
  const injection = connect(
    http.get(
      `${BASE_URL}${path}`,
      reply.bind(undefined, {
        carts,
        total: 1000,
        users,
      }),
    ),
  );

  await expect(make(list, injection)()).rejects.toThrow(HttpError);
}

export function checkRegions() {
  const regions = tally([
    order,
    { ...order, id: 2, total: 0.1 },
    { ...order, id: 3, total: 0.2 },
  ]);

  expect(regions).toHaveLength(51);
  expect(regions.map(readCode)).toEqual(REGIONS.map(readCode));
  expect(regions.filter(hasOrders)).toEqual([
    {
      code: "TX",
      lat: 31.05,
      lng: -97.56,
      name: "Texas",
      orders: 3,
      value: 54.3,
    },
  ]);
  expect(tally([]).filter(hasOrders)).toEqual([]);
}

export function checkUnknown() {
  const stray = {
    ...order,
    customer: {
      ...order.customer,
      address: { ...order.customer.address, region: "ZZ" },
    },
  };

  expect(tally([order, stray])).toHaveLength(52);
  expect(tally([stray]).at(-1)).toEqual({
    code: UNKNOWN,
    lat: null,
    lng: null,
    name: "Unknown",
    orders: 1,
    value: 54,
  });
  expect(filter([order, stray], "TX")).toEqual([order]);
  expect(filter([order, stray], "ZZ")).toEqual([stray]);
  expect(filter([order, stray], "CA")).toEqual([]);
  const orders = [order, stray];

  expect(filter(orders, "")).toBe(orders);
}

test(
  "orders join customers, omit missing customers and sort by identifier",
  checkList,
);

test(
  "order details include discounted lines and the shipping address",
  checkDetail,
);

test("an empty cart listing returns no orders", checkEmpty);

test("missing carts and customers reject order details", checkMissing);

test.each([
  "id",
  "userId",
  "discountedTotal",
  "totalProducts",
  "totalQuantity",
])("order reads reject an invalid cart %s", checkInvalidCart);

test.each(["id", "firstName", "lastName", "address"])(
  "order reads reject an invalid customer %s",
  checkInvalidUser,
);

test.each(["address", "city", "country", "postalCode", "stateCode"])(
  "order reads reject an invalid address %s",
  checkInvalidAddress,
);

test.each(["id", "price", "quantity", "thumbnail", "title", "discountedTotal"])(
  "order details reject an invalid line %s",
  checkInvalidLine,
);

test.each(["/carts", "/users"])("order lists reject partial %s", checkPartial);

test("regional totals keep 51 states and round currency", checkRegions);

test(
  "unknown regions and region filters preserve the old behavior",
  checkUnknown,
);
