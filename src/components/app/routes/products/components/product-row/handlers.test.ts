import type { Product } from "@/services/products/types";
import { make } from "framework/testing";

import { addOne, removeOne } from "./handlers";
import { find } from "./mocks";

export async function checkHandlers() {
  const setStock = vi
    .fn<(id: number, stock: number) => Promise<Product>>()
    .mockResolvedValue(find(0));

  const given = {
    async: { setStock },
    i18n: { failed: "Stock was not saved." },
    id: 1,
    stock: { count: 2 },
  };

  await make(addOne, given)();
  await make(removeOne, given)();
  await make(removeOne, { ...given, stock: { count: 0 } })();
  expect(setStock.mock.calls).toEqual([
    [1, 3, "Stock was not saved."],
    [1, 1, "Stock was not saved."],
    [1, 0, "Stock was not saved."],
  ]);
}

test(
  "stock handlers return the write and keep the count nonnegative",
  checkHandlers,
);
