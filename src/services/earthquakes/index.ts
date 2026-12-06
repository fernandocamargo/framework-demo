import { EVENTS_PATH } from "@/clients/emsc/constants";

import { LIMIT } from "./constants";
import { createDeadline } from "./helpers/deadline";
import { quake } from "./helpers/event";
import { watch as follow } from "./helpers/feed";
import { collect, compare } from "./helpers/origins";
import { isCatalogue, isDetail } from "./helpers/validation";
import type { Arrival } from "./types";

export const recent =
  ({
    clients: {
      emsc: { get },
    },
  }) =>
  async (signal?: AbortSignal) => {
    const deadline = createDeadline(signal);

    const { features } = await get(EVENTS_PATH, isCatalogue, {
      query: { format: "json", limit: LIMIT, minmag: 2.5, orderby: "time" },
      signal: deadline,
    });

    deadline.throwIfAborted();

    return features.map(quake);
  };

export const detail =
  ({
    clients: {
      emsc: { get },
    },
  }) =>
  async (id: string, signal: AbortSignal) => {
    const deadline = createDeadline(signal);

    const {
      properties: { origins },
    } = await get(EVENTS_PATH, isDetail, {
      query: {
        eventid: id,
        format: "json",
        includeallorigins: "true",
        includearrivals: "true",
      },
      signal: deadline,
    });

    deadline.throwIfAborted();

    const arrivals = origins.features.flatMap(collect).sort(compare);

    const earliest = new Map<string, Arrival>();

    for (const pick of arrivals) {
      const key = `${pick.sta}/${pick.phase}`;

      if (!earliest.has(key)) earliest.set(key, { ...pick, id: key });
    }

    return [...earliest.values()];
  };

export const watch =
  ({
    clients: {
      emsc: { connect },
      mapbox: { satellite },
    },
    services: { earthquakes },
  }) =>
  (signal: AbortSignal) =>
    follow(
      {
        connect,
        recent: earthquakes.recent,
        satellite,
      },
      signal,
    );
