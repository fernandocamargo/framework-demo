import { rates } from "@/clients/frankfurter/fixtures";
import { recover } from "@/components/app/routes/report/components/rates/helpers/places";
import { failures, toasts } from "framework";
import type { Failure } from "framework";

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

export function verifyPlacesRecovery() {
  const receive = vi.fn<(event: Failure) => void>();
  const cause = new Error("Countries unavailable");
  failures.addEventListener("failure", receive);

  try {
    expect(recover(cause)).toBeUndefined();
    expect(receive).toHaveBeenCalledTimes(1);
    expect(receive.mock.calls[0]?.[0].detail).toMatchObject({
      error: cause,
      folder: "components/app/routes/report/components/rates",
      handled: true,
      inline: true,
      source: "countries",
      surface: "read",
    });
    expect(toasts.visibleToasts).toHaveLength(0);
  } finally {
    failures.removeEventListener("failure", receive);
    toasts.clear();
  }
}

test(
  "a failed countries lookup reports inline before falling back",
  verifyPlacesRecovery,
);
