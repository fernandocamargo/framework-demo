import { createContext, use } from "react";

import { install } from "./style";

export const Interim = createContext(false);

export const attributes = {
  "aria-busy": true,
  "aria-hidden": true,
  inert: true,
} as const;

export const useInterim = () => use(Interim);

export const useAttributes = () => (useInterim() ? attributes : {});

install({
  path: "framework/interim",
  rules: `[aria-busy][inert], [aria-busy][inert] * {
    color: transparent;
    text-shadow: none;
    -webkit-text-fill-color: transparent;
  }
  [aria-busy][inert] :is(img, svg, canvas, video) {
    visibility: hidden;
  }`,
});
