import type { LngLatBoundsLike } from "react-map-gl/maplibre";

export const BOUNDS: LngLatBoundsLike = [
  [-125, 24],
  [-66.5, 49.5],
];

export const STYLESHEET = new URL(
  "maplibre-gl/dist/maplibre-gl.css",
  import.meta.url,
).href;
