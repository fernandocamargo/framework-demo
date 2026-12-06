import { position } from "@/clients/hsl/fixtures";

import { readPosition } from "./helpers/position";
import mocks from "./mocks";

test("tram mocks contain the gathered fixture data", () => {
  expect(mocks.watch.typical).toEqual([
    readPosition(JSON.stringify(position))?.marker,
  ]);
  expect(mocks.watch.empty).toEqual([]);
});
