import { cleanup, render } from "@testing-library/react";
import { Suspense } from "react";
import { IntlProvider } from "react-intl";

import { collect } from "@/services/trades/helpers/feed";
import type { Trade } from "@/services/trades/types";

import { render as write } from "./rows";

export const create = (id: number): Trade => ({
  id,
  price: id,
  quantity: 0.015,
  side: "buy",
  time: "2026-11-23T10:00:00Z",
});

export const show = (trades: Trade[]) => (
  <IntlProvider locale="en-US">
    <Suspense fallback={null}>
      {!!trades.length && (
        <table>
          <tbody>
            {trades.map(write.bind(undefined, { buy: "Buy", sell: "Sell" }))}
          </tbody>
        </table>
      )}
    </Suspense>
  </IntlProvider>
);

export async function check() {
  const initial = collect([], [1, 2, 3, 4, 5, 6, 7, 8].map(create));
  const shown = render(show(initial));
  const initialRows = await shown.findAllByRole("row");

  const steps = [[9], [10, 11], [12], [13, 14]];
  const state = { rows: initialRows, trades: initial };

  for (const incoming of steps) {
    const previousTrades = state.trades;
    const previousRows = state.rows;
    const nextTrades = collect(previousTrades, incoming.map(create));

    shown.rerender(show(nextTrades));
    const updatedRows = await shown.findAllByRole("row");

    expect(updatedRows).toHaveLength(8);

    for (const [index, row] of updatedRows.entries()) {
      const nextTrade = nextTrades[index];
      const previousTrade = previousTrades[index];

      expect(row.querySelector("data")?.getAttribute("value")).toBe(
        String(nextTrade?.id),
      );

      // Surviving trades keep their exact DOM node and slot; evicted slots mount a fresh keyed row.
      expect(row === previousRows[index]).toBe(
        nextTrade?.id === previousTrade?.id,
      );
    }

    state.rows = updatedRows;
    state.trades = nextTrades;
  }
}

afterEach(cleanup);

test(
  "live trade batches key rows by trade id and keep surviving rows pinned in place",
  check,
);
