import { epicenter } from "@/services/earthquakes/helpers/event";
import type { Epicenter, Quake, Snapshot } from "@/services/earthquakes/types";

/** The stronger earthquake wins. The first earthquake wins a tie. */
export const stronger = (best: Quake | undefined, event: Quake) =>
  best && best.magnitude >= event.magnitude ? best : event;

export const has = (id: string, quake: Quake) => quake.id === id;

export const find = (events: readonly Quake[], id: string) =>
  events.find(has.bind(undefined, id));

export const strongest = (events: readonly Quake[]) =>
  events.reduce(stronger, undefined);

export const isListing = (events: readonly Quake[]) => events.length > 0;

export const isAnother = (
  events: readonly Quake[],
  selected: Quake | undefined,
  id: string,
) => id !== selected?.id && find(events, id) !== undefined;

/** The list observes epicenters while the flow receives complete query data. */
export const present = (
  snapshot: null | Snapshot,
): Omit<Snapshot, "events"> & { events: readonly Epicenter[] } => {
  if (snapshot === null)
    throw new Error("The earthquake stream ended before its first snapshot.");

  return { ...snapshot, events: snapshot.events.map(epicenter) };
};
