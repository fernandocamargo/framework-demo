import type { StateExamples } from "framework-typescript-plugin/storybook/types";

import type { Quake } from "@/services/earthquakes/types";
import { report } from "framework";

import { read as readArrivals } from "./helpers/arrivals";
import {
  isAnother as differs,
  find,
  isListing as hasEvents,
  strongest,
} from "./helpers/catalogue";
import { hasRevision, readRevision } from "./helpers/revision";
import { select } from "./helpers/view";
import type { Remembered } from "./types";

export const description =
  "Which earthquake the panel shows, and which stations picked it up.";

/** The panel shows the same earthquake when the person comes back to it, in the same tab. */
export const persist = true;

export const context = (): Remembered => ({ events: [] });

export const view = { select };

export const example: Quake = {
  depth: 19,
  id: "ridge",
  lat: -21.1,
  lon: -68.1,
  magnitude: 4.6,
  region: "Pacific Ridge",
  revised: Date.parse("2026-11-23T10:00:00Z"),
  time: Date.parse("2026-11-23T09:30:00Z"),
};

export const examples = {
  "following.picked": {
    context: {
      arrivals: [
        {
          datetime: "2026-11-23T09:30:08Z",
          id: "ridge",
          phase: "P",
          sta: "PAC",
        },
      ],
      events: [example],
      selected: example,
    },
  },
  "following.picking": { context: { events: [example], selected: example } },
} satisfies StateExamples<Remembered>;

export const isListing = ({
  event: {
    data: { events },
  },
}) => hasEvents(events);

export const chooseStrongest = ({
  event: {
    data: { events },
  },
}) => ({
  arrivals: undefined,
  events,
  selected: strongest(events),
});

export const keepCatalogue = ({
  event: {
    data: { events },
  },
}) => ({ events });

export const isAnother = ({ context: { events, selected }, event: { id } }) =>
  differs(events, selected, id);

export const choose = ({ context: { events }, event: { id } }) => ({
  arrivals: undefined,
  selected: find(events, id),
});

export const isRevised = ({
  context: { selected },
  event: {
    data: { events },
  },
}) => hasRevision(events, selected);

export const followRevision = ({
  context: { selected },
  event: {
    data: { events },
  },
}) => ({
  events,
  selected: readRevision(events, selected),
});

/** The earthquake whose arrivals are read. */
export const readShown = ({ context: { selected } }) => selected?.id;

/** Keeps the arrivals read. */
export const keepArrivals = ({ event: { output } }) => ({
  arrivals: readArrivals(output),
});

/** None could be read: the arrivals shown stay, or none show. */
export const keepShown = ({ context: { arrivals }, event: { error } }) => {
  report(error);

  return { arrivals: arrivals ?? [] };
};

export default ({ async: { detail } }) => ({
  following: {
    description: "The panel follows the catalogue while it shows.",
    on: { read: { actions: keepCatalogue } },
    states: {
      waiting: {
        description: "Nothing is listed yet.",
        on: {
          read: {
            actions: chooseStrongest,
            guard: isListing,
            target: "picking",
          },
        },
      },
      picking: {
        description: "Reading which stations picked up the earthquake shown.",
        invoke: {
          input: readShown,
          onDone: { actions: keepArrivals, target: "picked" },
          onError: { actions: keepShown, target: "picked" },
          src: detail,
        },
        on: {
          inspect: {
            actions: choose,
            guard: isAnother,
            reenter: true,
            target: "picking",
          },
          read: {
            actions: followRevision,
            guard: isRevised,
            reenter: true,
            target: "picking",
          },
        },
      },
      picked: {
        description: "The stations that picked up the earthquake show.",
        on: {
          inspect: { actions: choose, guard: isAnother, target: "picking" },
          read: {
            actions: followRevision,
            guard: isRevised,
            target: "picking",
          },
        },
      },
    },
  },
});
