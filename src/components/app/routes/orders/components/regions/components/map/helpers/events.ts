import type { MapEvent } from "react-map-gl/maplibre";

import { BOUNDS } from "@/components/app/routes/orders/components/regions/components/map/constants";
import { report } from "framework";

export const fit = ({ target }: MapEvent) => {
  const credits =
    target
      .getContainer()
      .querySelector(".maplibregl-ctrl-attrib")
      ?.getBoundingClientRect().height ?? 0;

  target.fitBounds(BOUNDS, {
    animate: false,
    padding: { bottom: credits + 8, left: 8, right: 8, top: 8 },
  });
};

export const prepare = (
  send: (event: { type: "fail" }) => void,
  { target }: MapEvent,
) => {
  const canvas = target.getCanvas();
  canvas.tabIndex = -1;
  canvas.removeAttribute("role");
  canvas.removeAttribute("aria-label");
  canvas.setAttribute("aria-hidden", "true");
  target.getCanvasContainer().setAttribute("aria-hidden", "true");
  target.touchZoomRotate.disableRotation();
  target.once("webglcontextlost", fail.bind(undefined, send));
};

export const fail = (send: (event: { type: "fail" }) => void) => {
  report(new Error("WebGL context lost"), {
    folder: "components/app/routes/orders/components/regions/components/map",
    handled: true,
    inline: true,
    source: "webglcontextlost",
    surface: "resource",
  });
  send({ type: "fail" });
};
