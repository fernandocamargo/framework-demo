import { message } from "@/helpers/message";
import type {
  Epicenter,
  EventFeature,
  Quake,
} from "@/services/earthquakes/types";

import { isEvent } from "./validation";

export const quake = ({ id, properties }: EventFeature): Quake => ({
  depth: properties.depth,
  id,
  lat: properties.lat,
  lon: properties.lon,
  magnitude: properties.mag,
  region: properties.flynn_region,
  revised: Date.parse(properties.lastupdate),
  time: Date.parse(properties.time),
});

export const epicenter = ({
  id,
  lat,
  lon,
  magnitude,
  region,
  time,
}: Quake): Epicenter => ({ id, lat, lon, magnitude, region, time });

export const sameEpicenter = (a: Epicenter, b: Epicenter) =>
  a.id === b.id &&
  a.lat === b.lat &&
  a.lon === b.lon &&
  a.magnitude === b.magnitude &&
  a.region === b.region &&
  a.time === b.time;

export const isMessageText = (value: unknown): value is string =>
  typeof value === "string";

/** A socket message's earthquake: the shared decoder reads the JSON record, the event check the rest. */
export const parseMessage = (text: string) => {
  const decoded = message(text);

  return decoded && "data" in decoded && isEvent(decoded.data)
    ? quake(decoded.data)
    : undefined;
};
