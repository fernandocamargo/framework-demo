import { expect, test } from "vitest";

import type { Snapshot } from "@/services/earthquakes/types";

import { collect, retain } from "./feed";

export const ignore = () => undefined;

export const quake = {
  depth: 10,
  id: "quake",
  lat: 10,
  lon: 20,
  magnitude: 3,
  region: "Coast",
  revised: 2,
  time: 100,
};

export const initial: Snapshot = {
  catalogue: "loading",
  events: [],
  retry: ignore,
  satellite: ignore,
  socket: "connecting",
};

export function verify() {
  const ready = collect(initial, { catalogue: "ready", events: [quake] });
  expect(ready.events).toEqual([quake]);
  const failed = collect(initial, { catalogue: { message: "Offline" } });
  expect(collect(failed, { catalogue: "loading" }).catalogue).toBe("loading");
  expect(collect(ready, { catalogue: "loading" }).catalogue).toBe("ready");
  expect(collect(ready, { events: [{ ...quake, revised: 1 }] }).events).toEqual(
    [quake],
  );
  expect(
    collect(ready, { events: [{ ...quake, depth: 12, revised: 3 }] }).events[0]
      ?.depth,
  ).toBe(12);
  expect(collect(ready, { catalogue: { message: "Offline" } }).catalogue).toBe(
    "ready",
  );
}

test(
  "earthquake snapshots retain revisions and a ready catalogue during failed polls",
  verify,
);

export function verifyReturn() {
  expect(retain(null, initial)).toEqual(initial);
  const latest = collect(initial, { catalogue: "ready", events: [quake] });
  const reconnecting = retain(latest, initial);
  expect(reconnecting.events).toEqual([quake]);
  expect(reconnecting.catalogue).toBe("ready");

  const older = collect(initial, {
    catalogue: "ready",
    events: [{ ...quake, magnitude: 2, revised: 1 }],
  });

  expect(retain(reconnecting, older).events).toEqual([quake]);
}

test(
  "a resumed stream retains newer cached revisions over an older catalogue",
  verifyReturn,
);
