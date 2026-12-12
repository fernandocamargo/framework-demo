import type { MapEvent } from "react-map-gl/maplibre";

import { report } from "framework";

import { prepare } from "./helpers/events";

export const fail =
  ({ state: { send } }) =>
  (event: { error?: unknown; target: MapEvent["target"] | null }) => {
    report(event.error ?? new Error("Map failed"), {
      folder: "components/app/routes/orders/components/regions/components/map",
      handled: true,
      inline: true,
      source: "maplibre",
      surface: "resource",
    });

    if (!event.target?.loaded()) send({ type: "fail" });
  };

export const load =
  ({ state: { send } }) =>
  (event: MapEvent) => {
    prepare(send, event);
    send({ type: "load" });
  };
