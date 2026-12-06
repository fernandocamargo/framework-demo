import type { Arrival, Origin } from "@/services/earthquakes/types";

export const collect = ({ properties: { arrivals } }: Origin) => arrivals ?? [];

export const compare = (first: Arrival, second: Arrival) =>
  Date.parse(first.datetime) - Date.parse(second.datetime);
