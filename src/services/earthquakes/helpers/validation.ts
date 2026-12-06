import type {
  Arrival,
  Catalogue,
  EventDetail,
  EventFeature,
} from "@/services/earthquakes/types";

export const isRecord = (value: unknown): value is object =>
  value !== null && typeof value === "object" && !Array.isArray(value);

export const isNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

export const isTime = (value: unknown): value is string =>
  typeof value === "string" && Number.isFinite(Date.parse(value));

export const isEvent = (value: unknown): value is EventFeature => {
  if (
    !isRecord(value) ||
    !("id" in value) ||
    typeof value.id !== "string" ||
    !("properties" in value)
  )
    return false;

  const props = value.properties;

  return (
    isRecord(props) &&
    "lat" in props &&
    isNumber(props.lat) &&
    Math.abs(props.lat) <= 90 &&
    "lon" in props &&
    isNumber(props.lon) &&
    Math.abs(props.lon) <= 180 &&
    "depth" in props &&
    isNumber(props.depth) &&
    "mag" in props &&
    isNumber(props.mag) &&
    "flynn_region" in props &&
    typeof props.flynn_region === "string" &&
    "time" in props &&
    isTime(props.time) &&
    "lastupdate" in props &&
    isTime(props.lastupdate)
  );
};

export const isCatalogue = (value: unknown): value is Catalogue =>
  isRecord(value) &&
  "features" in value &&
  Array.isArray(value.features) &&
  value.features.every(isEvent);

export const isArrival = (value: unknown): value is Arrival =>
  isRecord(value) &&
  "id" in value &&
  typeof value.id === "string" &&
  "sta" in value &&
  typeof value.sta === "string" &&
  "phase" in value &&
  typeof value.phase === "string" &&
  "datetime" in value &&
  isTime(value.datetime);

export const isOrigin = (
  value: unknown,
): value is EventDetail["properties"]["origins"]["features"][number] => {
  if (
    !isRecord(value) ||
    !("properties" in value) ||
    !isRecord(value.properties)
  )
    return false;

  return (
    !("arrivals" in value.properties) ||
    (Array.isArray(value.properties.arrivals) &&
      value.properties.arrivals.every(isArrival))
  );
};

export const isDetail = (value: unknown): value is EventDetail => {
  if (
    !isRecord(value) ||
    !("properties" in value) ||
    !isRecord(value.properties) ||
    !("origins" in value.properties)
  )
    return false;

  const { origins } = value.properties;

  return (
    isRecord(origins) &&
    "features" in origins &&
    Array.isArray(origins.features) &&
    origins.features.every(isOrigin)
  );
};
