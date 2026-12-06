import type { Route } from "@playwright/test";

export const serve = (route: Route) =>
  route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: {
      layers: [
        {
          id: "background",
          paint: { "background-color": "#e8edf0" },
          type: "background",
        },
      ],
      sources: {},
      version: 8,
    },
  });

export const disable = () => {
  HTMLCanvasElement.prototype.getContext = () => null;
};
