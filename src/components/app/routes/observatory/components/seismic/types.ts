import type { MouseEventHandler } from "react";

import type { Arrival, Quake, Snapshot } from "@/services/earthquakes/types";

/** The catalogue, selected earthquake and arrivals remain serializable for tab persistence. */
export type Remembered = {
  arrivals?: readonly Arrival[];
  events: readonly Quake[];
  selected?: Quake;
};

/** What the panel's events carry: the earthquake a person inspects. `read` carries the latest snapshot. */
export type Events = {
  inspect: { id: string };
  read: { data: Snapshot };
};

export type Formats = {
  clock: (time: number | string) => string;
  locale: string;
  number: (value: number, digits?: number) => string;
};

export type Catalogue = Formats & {
  inspect: MouseEventHandler<HTMLButtonElement>;
  selected: string | undefined;
};
