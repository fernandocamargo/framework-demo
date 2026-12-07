import { effectTsResolver } from "@hookform/resolvers/effect-ts";
import { Schema } from "effect";
import { createFormControl } from "react-hook-form";

import defaults from "./forms/change";
import schema from "./forms/change/schema";
import { change, diagnose } from "./rule";

export function verifyPrices() {
  expect(change(100, { direction: "increase", percent: 15 })).toBe(115);
  expect(change(93.99, { direction: "increase", percent: 15 })).toBe(108.09);
  expect(change(0.01, { direction: "decrease", percent: 99 })).toBe(0.01);
  expect(change(199.99, { direction: "decrease", percent: 10 })).toBe(179.99);
  expect(diagnose({ direction: "decrease", percent: 100 })).toBe(
    "decreaseTooLarge",
  );
  expect(diagnose({ direction: "increase", percent: 501 })).toBe(
    "increaseTooLarge",
  );
  expect(diagnose({ direction: "increase", percent: 500 })).toBeNull();
}

export async function verifyValidation() {
  const decode = Schema.decodeUnknownSync(schema);

  const form = createFormControl({
    defaultValues: defaults,
    resolver: effectTsResolver(schema),
  });

  const submit = vi.fn<() => void>();

  for (const [percent, key] of [
    ["", "missing"],
    ["0", "none"],
    ["-1", "none"],
    ["NaN", "number"],
    ["Infinity", "number"],
    ["100", "decreaseTooLarge"],
  ] as const) {
    expect(() => decode({ ...defaults, percent })).toThrow(/./);
    form.setValue("percent", percent);
    await form.handleSubmit(submit)();
    expect(form.getFieldState("percent").error?.message).toBe(key);
  }

  expect(submit).not.toHaveBeenCalled();
  expect(
    decode({ ...defaults, direction: "increase", percent: "500" }).percent,
  ).toBe(500);
}

test("prices round to cents and never fall below one cent", verifyPrices);

test("the form rejects the old rule problems before preview", verifyValidation);
