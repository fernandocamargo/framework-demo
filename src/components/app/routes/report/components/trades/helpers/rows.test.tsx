import { cleanup, render } from "@testing-library/react";
import { Suspense } from "react";
import { IntlProvider } from "react-intl";

import type { Trade } from "@/services/trades/types";

import { render as write } from "./rows";

export const create = (id: number): Trade => ({
  id,
  price: id,
  quantity: 0.015,
  side: "buy",
  time: "2026-11-23T10:00:00Z",
});

export const show = (ids: number[]) => {
  const trades = ids.map(create);

  return (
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
};

export async function check() {
  const shown = render(show([8, 7, 6, 5, 4, 3, 2, 1]));
  const original = await shown.findAllByRole("row");

  for (const ids of [
    [9, 8, 7, 6, 5, 4, 3, 2],
    [11, 10, 9, 8, 7, 6, 5, 4],
    [12, 11, 10, 9, 8, 7, 6, 5],
    [14, 13, 12, 11, 10, 9, 8, 7],
  ]) {
    shown.rerender(show(ids));
    const updated = await shown.findAllByRole("row");

    expect(updated).toHaveLength(8);

    for (const [index, row] of updated.entries()) {
      expect(row).toBe(original[index]);
      expect(row.querySelector("data")?.getAttribute("value")).toBe(
        String(ids[index]),
      );
    }
  }
}

afterEach(cleanup);

test(
  "four trade batches update the eight row slots without moving or replacing them",
  check,
);
