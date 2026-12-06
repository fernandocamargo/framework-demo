import { rates } from "@/clients/frankfurter/fixtures";

import { summarize } from "./index";

test("exchange rates use the first and last published dates with the full observed range", () => {
  const { asOf, days, moves, rows } = summarize([...rates].reverse());
  const euro = rows.find(({ code }) => code === "EUR");

  expect(asOf).toBe("2026-10-16");
  expect(days).toBe(3);
  expect(rows).toHaveLength(7);
  expect(euro).toMatchObject({ high: 0.875, low: 0.86, rate: 0.875 });
  expect(euro?.change).toBeCloseTo(0.875 / 0.86 - 1);
  expect(moves[0]?.code).toBe("BRL");
  expect(moves[0]?.change).toBeCloseTo(-0.04);
});

test("an empty feed has no observations or currency rows", () => {
  expect(summarize([])).toEqual({
    asOf: undefined,
    days: 0,
    moves: [],
    rows: [],
  });
});
