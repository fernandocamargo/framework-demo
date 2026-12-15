import { products } from "@/clients/dummyjson/fixtures";
import { createHttp } from "@/helpers/http";
import type { Wire } from "@/helpers/http/types";
import { make } from "framework/testing";

import { remove as omit } from "./helpers/deletions";
import { deplete, empty, replace, revise } from "./helpers/stock";
import {
  create,
  get,
  remove,
  search,
  sellOut,
  setPrice,
  setStock,
  update,
} from "./index";
import type { Detailed, Page } from "./types";
import { writes } from "./writes";

export function checkWrites() {
  expect(writes()).toEqual([
    {
      operation: setStock,
      reads: [
        { operation: search, update: replace },
        { operation: get, update: revise },
      ],
    },
    {
      operation: sellOut,
      reads: [
        { invalidate: false, operation: search, update: empty },
        { invalidate: false, operation: get, update: deplete },
      ],
    },
    {
      operation: update,
      reads: [
        { operation: search, update: replace },
        { operation: get, update: revise },
      ],
    },
    {
      operation: setPrice,
      reads: [
        { operation: search, update: replace },
        { operation: get, update: revise },
      ],
    },
    { operation: create, reads: [{ operation: search }] },
    {
      operation: remove,
      reads: [{ operation: search, update: omit }, { operation: get }],
    },
  ]);
  const first = products[0];
  const second = products[1];

  if (!first || !second) throw new Error("Missing products.");
  const page: Page = { items: [first, second], page: 1, pages: 1, total: 2 };

  const changed = replace(page, {
    id: first.id,
    stock: 5,
  });

  expect(changed.items[0]?.stock).toBe(5);
  expect(changed.items[1]).toBe(second);
  expect(page.items[0]?.stock).toBe(0);
  const detail: Detailed = { ...first, images: [first.thumbnail] };
  expect(revise(detail, { id: first.id, stock: 5 })).toEqual({
    ...detail,
    stock: 5,
  });
  expect(revise(detail, { id: second.id, stock: 5 })).toBe(detail);
}

test(
  "writes name operations by reference and update cached catalogue and detail answers without mutation",
  checkWrites,
);

export function checkUpdate() {
  const first = products[0];
  const second = products[1];

  if (!first || !second) throw new Error("Missing products.");

  const changes = {
    ...first,
    brand: "South",
    price: 42,
    stock: 7,
    title: "Revised lamp",
  };

  const page: Page = { items: [first, second], page: 1, pages: 1, total: 2 };
  const changed = replace(page, changes);
  expect(changed.items[0]).toEqual(changes);
  expect(changed.items[1]).toBe(second);
  expect(page.items[0]).toBe(first);
  const detail: Detailed = { ...first, images: [first.thumbnail] };
  expect(revise(detail, changes)).toEqual({ ...detail, ...changes });
  expect(revise({ ...detail, id: second.id }, changes).title).toBe(first.title);
}

test(
  "an editor update changes matching catalogue and detail answers without mutation",
  checkUpdate,
);

export async function checkOperations() {
  const product = products[0];

  if (!product) throw new Error("Missing product fixture.");

  const changes = {
    brand: "North",
    category: "lighting",
    description: "Updated lamp",
    price: 42,
    stock: 7,
    title: "Changed lamp",
  };

  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(Response.json({ ...product, ...changes }))
    .mockResolvedValueOnce(Response.json({ ...product, ...changes, id: 999 }));

  const clients = {
    dummyjson: createHttp({ baseUrl: "https://dummyjson.com", wire }),
  };

  await expect(
    make(update, { clients })({ ...changes, id: product.id }),
  ).resolves.toMatchObject(changes);
  expect(wire.mock.calls[0]?.[0]).toBe(
    `https://dummyjson.com/products/${product.id}`,
  );
  expect(wire.mock.calls[0]?.[1]).toMatchObject({
    body: JSON.stringify(changes),
    method: "PATCH",
  });
  await expect(make(create, { clients })(changes)).resolves.toBeUndefined();
  expect(wire.mock.calls[1]?.[0]).toBe("https://dummyjson.com/products/add");
  expect(wire.mock.calls[1]?.[1]).toMatchObject({
    body: JSON.stringify(changes),
    method: "POST",
  });
}

test(
  "editor writes use the existing DummyJSON PATCH and POST operations",
  checkOperations,
);

export async function checkRemoval() {
  const first = products[0];
  const second = products[1];

  if (!first || !second) throw new Error("Missing product fixtures.");
  const page: Page = { items: [first, second], page: 1, pages: 2, total: 13 };
  expect(omit(page, first.id)).toEqual({
    items: [second],
    page: 1,
    pages: 1,
    total: 12,
  });
  expect(omit(page, 999)).toBe(page);
  expect(page.items).toEqual([first, second]);
  const wire = vi.fn<Wire>().mockResolvedValue(Response.json(first));

  const clients = {
    dummyjson: createHttp({ baseUrl: "https://dummyjson.com", wire }),
  };

  await expect(make(remove, { clients })(first.id)).resolves.toEqual(first);
  expect(wire.mock.calls[0]?.[0]).toBe(
    `https://dummyjson.com/products/${first.id}`,
  );
  expect(wire.mock.calls[0]?.[1].method).toBe("DELETE");
}

test(
  "deletion removes only matching products from search answers without mutation",
  checkRemoval,
);

export async function checkPrice() {
  const first = products[0];
  const second = products[1];

  if (!first || !second) throw new Error("Missing price fixtures.");

  const page: Page = { items: [first, second], page: 1, pages: 1, total: 2 };
  const price = { id: first.id, price: 34.5 };
  const changed = replace(page, price);

  expect(changed.items[0]).toEqual({ ...first, price: 34.5 });
  expect(changed.items[1]).toBe(second);
  expect(page.items[0]).toBe(first);
  expect(revise({ ...first, images: [first.thumbnail] }, price)).toEqual({
    ...first,
    images: [first.thumbnail],
    price: 34.5,
  });

  const wire = vi
    .fn<Wire>()
    .mockResolvedValueOnce(Response.json({ ...first, price: 34.5 }))
    .mockResolvedValueOnce(
      Response.json({ message: "Refused" }, { status: 400 }),
    );

  const clients = {
    dummyjson: createHttp({ baseUrl: "https://dummyjson.com", wire }),
  };

  await expect(make(setPrice, { clients })(price)).resolves.toMatchObject(
    price,
  );
  expect(wire.mock.calls[0]?.[0]).toBe(
    `https://dummyjson.com/products/${first.id}`,
  );
  expect(wire.mock.calls[0]?.[1]).toMatchObject({
    body: JSON.stringify({ price: 34.5 }),
    method: "PATCH",
  });
  await expect(make(setPrice, { clients })(price)).rejects.toThrow(/Refused/);
}

test(
  "a price write updates matching answers without mutation and sends only the price",
  checkPrice,
);

export async function checkSellOut() {
  const first = products[0];
  const second = products[1];

  if (!first || !second) throw new Error("Missing product fixtures.");
  const wire = vi.fn<Wire>();

  const clients = {
    dummyjson: createHttp({ baseUrl: "https://dummyjson.com", wire }),
  };

  const stock = await make(sellOut, { clients })(second.id);
  const page: Page = { items: [first, second], page: 1, pages: 1, total: 2 };
  const detail: Detailed = { ...second, images: [second.thumbnail] };

  expect(stock).toEqual({ id: second.id, stock: 0 });
  expect(wire).not.toHaveBeenCalled();
  expect(empty(page, second.id)).toEqual({
    ...page,
    items: [first, { ...second, stock: 0 }],
  });
  expect(empty(page, second.id).items[0]).toBe(first);
  expect(deplete(detail, second.id)).toEqual({ ...detail, stock: 0 });
  expect(deplete(detail, first.id)).toBe(detail);
  expect(page.items[1]?.stock).toBe(4);
  expect(detail.stock).toBe(4);
}

test(
  "sellOut sends no request and its reader updates preserve other products and the original answers",
  checkSellOut,
);
