import { expect, test } from "vitest";

import { TRADE_LIMIT } from "@/services/trades/constants";
import type { Trade } from "@/services/trades/types";

import { collect, decode } from "./feed";

export const trade: Trade = {
  id: 1,
  price: 10,
  quantity: 1,
  side: "buy",
  time: "2026-12-01T10:00:00Z",
};

export const create = (_value: undefined, index: number) => ({
  ...trade,
  id: index + 2,
});

export const idOf = ({ id }: Trade) => id;

export function verify() {
  expect(decode("invalid")).toEqual([]);
  expect(
    decode(
      '{"channel":"trade","data":[{"symbol":"BTC/USD","trade_id":2,"price":10,"qty":1,"side":"buy","timestamp":"2026-12-01T10:00:00Z"}]}',
    ),
  ).toEqual([{ ...trade, id: 2 }]);
  expect(collect([trade], [{ ...trade, price: 11 }])).toEqual([trade]);
  const result = collect([trade], Array.from({ length: 10 }, create));
  expect(result).toHaveLength(TRADE_LIMIT);
  expect(result[0]?.id).toBe(11);

  const initial = collect([], Array.from({ length: TRADE_LIMIT }, create));
  expect(initial.map(idOf)).toEqual([9, 8, 7, 6, 5, 4, 3, 2]);

  const afterOne = collect(initial, [{ ...trade, id: 10 }]);
  expect(afterOne.map(idOf)).toEqual([9, 8, 7, 6, 5, 4, 3, 10]);

  const afterTwo = collect(afterOne, [
    { ...trade, id: 11 },
    { ...trade, id: 12 },
  ]);

  expect(afterTwo.map(idOf)).toEqual([9, 8, 7, 6, 5, 12, 11, 10]);
}

test("trades validate, deduplicate, order and bound their batches", verify);
