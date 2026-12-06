import { expect, test, vi } from "vitest";

import { POSITION_TTL } from "@/services/trams/constants";

import { collect } from "./feed";

export const marker = { id: "1/7", line: "7", x: 300, y: 380 };

export function verify() {
  vi.spyOn(Date, "now").mockReturnValue(100_000);

  try {
    const positions = collect([], { marker, time: 20 });
    expect(positions).toEqual([{ marker, received: 100_000, time: 20 }]);
    expect(
      collect(positions, { marker: { ...marker, x: 10 }, time: 19 }),
    ).toEqual(positions);
    expect(
      collect(positions, { marker: { ...marker, x: 10 }, time: 21 })[0]?.marker
        .x,
    ).toBe(10);
    expect(
      collect(
        [{ marker, received: 100_000 - POSITION_TTL - 1, time: 20 }],
        undefined,
      ),
    ).toEqual([]);
  } finally {
    vi.restoreAllMocks();
  }
}

test("tram positions reject old updates and expire absent vehicles", verify);
