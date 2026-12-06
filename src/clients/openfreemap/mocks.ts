import { http, HttpResponse } from "msw";

import { STYLE } from "./constants.ts";

export const read = () =>
  HttpResponse.json({
    layers: [
      {
        id: "background",
        paint: { "background-color": "#e8edf0" },
        type: "background",
      },
    ],
    sources: {},
    version: 8,
  });

export default [http.get(STYLE, read)];
