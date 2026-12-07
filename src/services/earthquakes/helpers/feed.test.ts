import { firstValueFrom } from "rxjs";
import { expect, test } from "vitest";

import type { Snapshot } from "@/services/earthquakes/types";
import { failures, toasts } from "framework";
import type { Failure } from "framework";

import { accept, collect, recover, retain } from "./feed";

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

export async function verifyReadNotices() {
  const receive = vi.fn<(event: Failure) => void>();
  failures.addEventListener("failure", receive);

  try {
    const cause = new Error("Catalogue unavailable");
    const update = await firstValueFrom(recover(cause));
    expect(accept(initial, update).catalogue).toBe(cause);
    expect(toasts.visibleToasts).toHaveLength(0);
    expect(receive.mock.calls[0]?.[0].detail).toMatchObject({
      error: cause,
      inline: true,
      surface: "read",
    });
    const ready = collect(initial, { catalogue: "ready", events: [quake] });
    const background = new Error("Catalogue poll unavailable");
    expect(accept(ready, await firstValueFrom(recover(background)))).toEqual(
      ready,
    );
    expect(toasts.visibleToasts).toHaveLength(1);
    expect(toasts.visibleToasts[0]?.content).toBe(background);
    expect(receive).toHaveBeenCalledTimes(2);
  } finally {
    failures.removeEventListener("failure", receive);
    toasts.clear();
  }
}

test(
  "P-005: catalogue failures stay inline until a successful read, and failed polls keep a toast",
  verifyReadNotices,
);
