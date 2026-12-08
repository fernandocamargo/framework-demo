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
    -webkit-text-fill-color: transparent;
  }
  [aria-busy][inert] :not(:has(*)) {
    background: var(--border, #d8d8d8);
    border-color: transparent;
    border-radius: var(--radius-s, 0.2rem);
    box-shadow: none;
    text-shadow: none;
    filter: brightness(0) invert(0.85);
  }`,
});
