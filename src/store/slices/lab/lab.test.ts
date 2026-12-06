import { append } from "./entries/reducers";
import initialize from "./settings";
import { change } from "./settings/reducers";
import type { Entry } from "./types";

test("settings validate all controls", () => {
  const current = initialize();

  const settings = {
    failureRate: 0.4,
    force: 429,
    latency: 750,
    offline: true,
    tokenMinutes: 5,
  } as const;

  expect(change()(current)(settings)).toEqual({ ...current, ...settings });
  expect(current.latency).toBe(0);

  for (const invalid of [
    { latency: -1 },
    { failureRate: Number.NaN },
    { failureRate: 1.1 },
    { tokenMinutes: 2 },
  ]) {
    expect(() => change()(current)(invalid)).toThrow(
      "Invalid network lab settings",
    );
  }
});

test("the session keeps only the last forty entries, newest first", () => {
  const entries = Array.from({ length: 45 }, (_, index): Entry => ({
    at: index,
    id: String(index),
    kind: "request",
    text: `/products/${index}`,
  }));

  const current = entries.reduce<Entry[]>(
    (current, entry) => append()(current)(entry),
    [],
  );

  expect(current).toHaveLength(40);
  expect(current[0]?.id).toBe("44");
  expect(current.at(-1)?.id).toBe("5");
});
