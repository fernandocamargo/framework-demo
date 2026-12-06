import { parseMessage } from "./event";

export const feature = {
  id: "coast",
  properties: {
    depth: 19,
    flynn_region: "California Coast",
    lastupdate: "2026-11-23T10:00:00Z",
    lat: 37.7,
    lon: -122.4,
    mag: 3.7,
    time: "2026-11-23T09:30:00Z",
  },
};

export const texts = [
  [
    "a socket message with an event",
    JSON.stringify({ action: "create", data: feature }),
  ],
  ["text that is not JSON", "<html>"],
  ["a JSON array", JSON.stringify([feature])],
  ["JSON null", "null"],
  ["a JSON number", "42"],
  ["a message with no data", JSON.stringify({ action: "create" })],
  ["a message whose data is not an event", JSON.stringify({ data: { id: 1 } })],
  [
    "a message whose event has no magnitude",
    JSON.stringify({
      data: { ...feature, properties: { ...feature.properties, mag: "big" } },
    }),
  ],
] as const;

/** What the feed makes of a socket message: the earthquake, or nothing. */
export const read = ([, text]: readonly [string, string]) => parseMessage(text);

test("a socket message becomes an earthquake only when it holds a valid event", () => {
  expect(texts.map(read)).toEqual([
    {
      depth: 19,
      id: "coast",
      lat: 37.7,
      lon: -122.4,
      magnitude: 3.7,
      region: "California Coast",
      revised: Date.parse("2026-11-23T10:00:00Z"),
      time: Date.parse("2026-11-23T09:30:00Z"),
    },
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
  ]);
});
