import { expect, test } from "vitest";

import { append } from "./helpers";

// Fundamentals, the slop scan's bug 6: two POSTs to a path with no mock file keep both items.
test("a POST to a path with no list starts one, and the next adds to it", () => {
  expect(append(append(undefined, { id: 1 }), { id: 2 })).toEqual([
    { id: 1 },
    { id: 2 },
  ]);
});
