// MapLibre's declarations require the GeoJSON namespace.
import type {} from "geojson";
import type { StyleSpecification } from "react-map-gl/maplibre";

import type { Tally } from "@/services/orders/types";

export type Props = {
  mapStyle?: string | StyleSpecification;
  tiles?: Tally[];
};

export type Observation = Tally & { lat: number; lng: number };

export type Events = { fail: object; load: object };
