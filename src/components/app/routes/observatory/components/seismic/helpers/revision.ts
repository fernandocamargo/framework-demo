import type { Quake } from "@/services/earthquakes/types";

export const has = (id: string, quake: Quake) => quake.id === id;

export const hasRevision = (
  events: readonly Quake[],
  selected: Quake | undefined,
) =>
  selected !== undefined &&
  (events.find(has.bind(undefined, selected.id))?.revised ?? selected.revised) >
    selected.revised;

export const readRevision = (
  events: readonly Quake[],
  selected: Quake | undefined,
) => selected && events.find(has.bind(undefined, selected.id));
