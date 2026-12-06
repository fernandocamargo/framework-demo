import { waitFor } from "@testing-library/react";
import { follow } from "framework-typescript-plugin/runtime/statechart";
import { setImmediate } from "node:timers/promises";
import { firstValueFrom, Subject } from "rxjs";
import { expect, test, vi } from "vitest";
import type { AnyActorRef } from "xstate";
import { createActor } from "xstate";

import type { Arrival, Quake, Snapshot } from "@/services/earthquakes/types";
import { intlOf, make, messagesOf } from "framework/testing";
import { queries } from "framework/testing";
import { build } from "framework/testing";

import { present } from "./helpers/catalogue";
import messages from "./i18n";
import describe, {
  context,
  followRevision,
  isAnother,
  isRevised,
  readShown,
} from "./state";

export const selected: Quake = {
  depth: 12.5,
  id: "quake",
  lat: 60.1234,
  lon: 24.5678,
  magnitude: 4.5,
  region: "HELSINKI",
  revised: Date.parse("2026-11-30T12:01:00Z"),
  time: Date.parse("2026-11-30T12:00:00Z"),
};

export const ignore = () => undefined;

export const snapshot = (events: readonly Quake[]): Snapshot => ({
  catalogue: "ready",
  events,
  retry: ignore,
  satellite: ignore,
  socket: "live",
});

export const read = (
  selected: Quake | undefined,
  events: readonly Quake[],
) => ({
  context: { events, selected },
  event: { data: snapshot(events), type: "read" as const },
  props: { feed: snapshot(events) },
});

export function verifyEmpty() {
  const input = read(undefined, []);

  expect(make(readShown, input)).toBeUndefined();
  expect(make(followRevision, input)).toEqual({
    events: [],
    selected: undefined,
  });
  expect(make(isRevised, input)).toBe(false);
  expect(
    make(isAnother, {
      ...read(undefined, [selected]),
      event: { id: "quake", type: "inspect" },
    }),
  ).toBe(true);
  expect(
    make(isAnother, { ...input, event: { id: "quake", type: "inspect" } }),
  ).toBe(false);
}

export function verifySelection() {
  const revised = { ...selected, revised: selected.revised + 1 };
  const input = read(selected, [revised]);

  expect(make(readShown, input)).toBe("quake");
  expect(
    make(isAnother, { ...input, event: { id: "quake", type: "inspect" } }),
  ).toBe(false);
  expect(make(isRevised, input)).toBe(true);
  expect(make(isRevised, read(selected, []))).toBe(false);
  expect(make(followRevision, input)).toEqual({
    events: [revised],
    selected: revised,
  });
}

export const detail = async () => [];

export async function verifyUpdates() {
  const path = "components/app/routes/observatory/components/seismic";
  const queryKey = ["framework", "read", path];

  const prepared = {
    className: path,
    feed: snapshot([]),
    i18n: messagesOf({ default: messages }, "en-US", undefined, path),
    intl: intlOf(),
    locale: "en-US",
  };

  queries.setQueryData(queryKey, prepared.feed);

  const { machine } = build(
    {
      async: { detail },
      context: start,
      id: path,
      invoke: follow({ queryKey }),
      services: {},
      states: describeStates,
      version: "test",
    },
    prepared,
  );

  const actor = createActor(machine, { input: prepared }).start();

  try {
    queries.setQueryData(queryKey, snapshot([selected]));
    await waitFor(expectSelected.bind(undefined, actor, selected));
    expect(actor.getSnapshot().hasTag("picked")).toBe(true);
    const revised = { ...selected, revised: selected.revised + 1 };
    queries.setQueryData(queryKey, snapshot([revised]));
    await waitFor(expectSelected.bind(undefined, actor, revised));
  } finally {
    actor.stop();
    queries.removeQueries({ queryKey });
  }
}

test("an absent selection stays absent", verifyEmpty);

test("selection and revision preserve their values", verifySelection);

test(
  "XState follows later query data without rebuilding the actor",
  verifyUpdates,
);

export async function verifyPendingSelection() {
  const first = new Subject<Arrival[]>();
  const resumed = new Subject<Arrival[]>();

  const load = vi
    .fn<(id: string | undefined, signal: AbortSignal) => Promise<Arrival[]>>()
    .mockImplementationOnce(() => firstValueFrom(first))
    .mockImplementationOnce(() => new Promise<Arrival[]>(ignore))
    .mockImplementationOnce(() => firstValueFrom(resumed));

  const replacement = { ...selected, id: "another-quake" };
  const feed = snapshot([selected, replacement]);
  const path = "components/app/routes/observatory/components/seismic";

  const prepared = {
    className: path,
    feed,
    i18n: messagesOf({ default: messages }, "en-US", undefined, path),
    intl: intlOf(),
    locale: "en-US",
  };

  const chart = {
    context,
    id: path,
    persist: true,
    services: {},
    states: () => make(describe, { async: { detail: load } }),
    version: "pending-selection-test",
  };

  const built = build(chart, prepared);
  const actor = createActor(built.machine, { input: prepared }).start();

  const arrival = {
    datetime: "2026-11-30T12:00:08Z",
    id: replacement.id,
    phase: "P",
    sta: "NEW",
  };

  try {
    actor.send({ data: snapshot([selected]), type: "read" });
    actor.send({ data: feed, type: "read" });
    actor.send({ id: replacement.id, type: "inspect" });
    expect(load.mock.calls.map(([id]) => id)).toEqual([
      selected.id,
      replacement.id,
    ]);
    expect(load.mock.calls[0]?.[1].aborted).toBe(true);

    first.next([{ ...arrival, id: selected.id, sta: "OLD" }]);
    await setImmediate();
    expect(actor.getSnapshot().hasTag("picking")).toBe(true);
    expect(actor.getSnapshot().context).toMatchObject({
      arrivals: undefined,
      selected: replacement,
    });

    sessionStorage.setItem(
      built.key,
      JSON.stringify(actor.getPersistedSnapshot()),
    );
    actor.stop();
    expect(load.mock.calls[1]?.[1].aborted).toBe(true);

    const restored = build(chart, prepared);

    const next = createActor(restored.machine, {
      input: prepared,
      snapshot: restored.snapshot,
    }).start();

    try {
      expect(load.mock.calls.map(([id]) => id)).toEqual([
        selected.id,
        replacement.id,
        replacement.id,
      ]);
      resumed.next([arrival]);
      await waitFor(() => {
        expect(next.getSnapshot().hasTag("picked")).toBe(true);
        expect(next.getSnapshot().context).toMatchObject({
          arrivals: [arrival],
          selected: replacement,
        });
      });
    } finally {
      next.stop();
    }
  } finally {
    actor.stop();
    sessionStorage.removeItem(built.key);
  }
}

test(
  "selection and restoration cancel stale detail and resume only the current selection",
  verifyPendingSelection,
);

export const start = context;

export const describeStates = () => make(describe, { async: { detail } });

export const expectSelected = (actor: AnyActorRef, selected: Quake) =>
  expect(actor.getSnapshot()).toMatchObject({ context: { selected } });

export function verifyProjection() {
  expect(present.bind(undefined, null)).toThrow("before its first snapshot");

  const first = present(snapshot([selected]));

  const revised = present(
    snapshot([{ ...selected, depth: 30, revised: selected.revised + 1 }]),
  );

  expect(first).toEqual(revised);
  expect(first.events[0]).not.toHaveProperty("depth");
  expect(first.events[0]).not.toHaveProperty("revised");
}

test(
  "the visible catalogue omits hidden metadata and rejects an empty stream",
  verifyProjection,
);
