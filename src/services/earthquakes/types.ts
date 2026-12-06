import type { Coordinates } from "@/clients/mapbox/types";

export type EventProperties = Coordinates & {
  depth: number;
  flynn_region: string;
  lastupdate: string;
  mag: number;
  time: string;
};

export type EventFeature = {
  id: string;
  properties: EventProperties;
};

export type Catalogue = { features: EventFeature[] };

export type Arrival = {
  datetime: string;
  id: string;
  phase: string;
  sta: string;
};

export type EventDetail = {
  properties: {
    origins: { features: { properties: { arrivals?: Arrival[] } }[] };
  };
};

export type Epicenter = Coordinates & {
  id: string;
  magnitude: number;
  region: string;
  time: number;
};

export type Quake = Epicenter & {
  depth: number;
  revised: number;
};

export type Snapshot = {
  catalogue: "loading" | "ready" | { message: string };
  events: readonly Quake[];
  retry: () => void;
  satellite: FeedSource["satellite"];
  socket: "connecting" | "live" | "reconnecting";
};

export type FeedSource = {
  connect: () => WebSocket;
  recent: (signal: AbortSignal) => Promise<Quake[]>;
  satellite: (point: Coordinates) => string | undefined;
};

export type Update = Partial<Pick<Snapshot, "catalogue" | "events" | "socket">>;

export type Origin = EventDetail["properties"]["origins"]["features"][number];
