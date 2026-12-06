import { expect, test } from "vitest";

import { read } from "./arrivals";

export function verify() {
  expect(read([])).toEqual([]);
  expect(read.bind(undefined, null)).toThrow("invalid arrivals");
  expect(read.bind(undefined, [{}])).toThrow("invalid arrivals");
}

test(
  "the flow accepts only validated arrivals from its completed actor",
  verify,
);
