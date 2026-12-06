import { snapshot } from "@/clients/kraken/fixtures";

import { decode } from "./helpers/feed";
import mocks from "./mocks";

test("trade mocks contain the gathered fixture data", () => {
  expect(mocks.watch.typical).toEqual(
    decode(JSON.stringify(snapshot)).slice(0, 1),
  );
  expect(mocks.watch.empty).toEqual([]);
});
