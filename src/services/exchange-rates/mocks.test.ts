import { rates } from "@/clients/frankfurter/fixtures";

import { isSeries } from "./helpers/validation";
import mocks from "./mocks";

test("rate variations satisfy the result schema and use fixtures", () => {
  for (const variation of Object.values(mocks.weekly)) {
    expect(isSeries(variation)).toBe(true);

    for (const rate of variation) expect(rates).toContainEqual(rate);
  }

  expect(mocks.weekly.empty).toEqual([]);
  expect(mocks.weekly.typical.length).toBeGreaterThan(0);
});
