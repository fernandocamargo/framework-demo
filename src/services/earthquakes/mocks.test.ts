import { catalogue, describe } from "@/clients/emsc/fixtures";

import { quake } from "./helpers/event";
import { collect } from "./helpers/origins";
import mocks from "./mocks";

test("earthquake mocks contain the gathered fixture data", () => {
  expect(mocks.recent.typical).toEqual(catalogue.features.map(quake));
  expect(mocks.detail.typical).toEqual(
    describe("ridge")
      .properties.origins.features.flatMap(collect)
      .map((arrival) => ({
        ...arrival,
        id: `${arrival.sta}/${arrival.phase}`,
      })),
  );
  expect(mocks.watch.typical).toMatchObject({
    catalogue: "ready",
    events: mocks.recent.typical,
    socket: "live",
  });
  expect(mocks.watch.empty).toMatchObject({
    catalogue: "ready",
    events: [],
    socket: "live",
  });
  expect(mocks.recent.empty).toEqual([]);
  expect(mocks.detail.empty).toEqual([]);
  expect(mocks.watch.typical.retry()).toBeUndefined();
  expect(mocks.watch.empty.satellite()).toBeUndefined();
});
