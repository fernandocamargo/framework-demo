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
}

test("trades validate, deduplicate, order and bound their batches", verify);
