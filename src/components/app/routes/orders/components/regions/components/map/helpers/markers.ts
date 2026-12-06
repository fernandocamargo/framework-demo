import { createElement } from "react";
import { Marker } from "react-map-gl/maplibre";
import { Link } from "react-router";

import type { Observation } from "@/components/app/routes/orders/components/regions/components/map/types";
import { change } from "@/components/app/routes/orders/helpers/search";
import type { Tally } from "@/services/orders/types";
import type { Message } from "framework";

export const includes = (tally: Tally): tally is Observation =>
  tally.orders > 0 && tally.lat !== null && tally.lng !== null;

export const render = (
  query: string,
  region: string | undefined,
  describe: Message<"components/app/routes/orders/components/regions/components/map/tile">,
  { code, lat, lng, name, orders }: Observation,
) =>
  createElement(
    Marker,
    { key: code, latitude: lat, longitude: lng },
    createElement(Link, {
      "aria-current": region === code ? "true" : undefined,
      "aria-hidden": true,
      className: "circle",
      style: { height: 14 * Math.sqrt(orders), width: 14 * Math.sqrt(orders) },
      tabIndex: -1,
      title: describe({ count: orders, name }),
      to: change(query, "region", region === code ? "" : code),
    }),
  );
