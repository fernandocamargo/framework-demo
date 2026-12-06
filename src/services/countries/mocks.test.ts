import { directory } from "@/clients/countries/fixtures";

import { isPlace } from "./helpers/validation";
import mocks from "./mocks";

test("country variations contain valid fixture places grouped by currency", () => {
  for (const variation of Object.values(mocks.byCurrency)) {
    for (const [currency, places] of variation) {
      expect(places.every(isPlace)).toBe(true);

      for (const place of places) {
        expect(place.currencies).toContain(currency);
        expect(directory.data.countries).toContainEqual(place);
      }
    }
  }

  expect(mocks.byCurrency.empty.size).toBe(0);
  expect(mocks.byCurrency.typical.size).toBeGreaterThan(0);
});
