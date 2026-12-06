import { createElement } from "react";

import { MAP_HEIGHT, MAP_WIDTH } from "@/services/trams/constants";
import type { Tram } from "@/services/trams/types";

export const render = ({ id, line, x, y }: Tram) =>
  createElement(
    "span",
    {
      key: id,
      style: {
        left: (100 * x) / MAP_WIDTH + "%",
        top: (100 * y) / MAP_HEIGHT + "%",
      },
    },
    line,
  );
