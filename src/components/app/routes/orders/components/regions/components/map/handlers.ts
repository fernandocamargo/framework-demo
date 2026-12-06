import type { MapEvent } from "react-map-gl/maplibre";

import { prepare } from "./helpers/events";

export const fail =
  ({ state: { send } }) =>
  (event: { target: MapEvent["target"] | null }) => {
    if (!event.target?.loaded()) send({ type: "fail" });
  };

export const load =
  ({ state: { send } }) =>
  (event: MapEvent) => {
    prepare(send, event);
    send({ type: "load" });
  };
