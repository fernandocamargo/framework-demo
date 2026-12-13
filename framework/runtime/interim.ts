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

export const SCOPE =
  ":is([aria-busy][inert], [aria-busy='true'] [aria-hidden='true'][inert])";

install({
  path: "framework/interim",
  rules: `${SCOPE}, ${SCOPE} *,
  ${SCOPE}::before, ${SCOPE}::after,
  ${SCOPE} *::before, ${SCOPE} *::after {
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
  }
  ${SCOPE} :is(input, textarea)::placeholder {
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
  }
  ${SCOPE}:is(:not(:has(*)), button, a, input, select, textarea):not(img, svg, canvas),
  ${SCOPE} :is(:not(:has(*)), button, a, input, select, textarea):not(img, svg, canvas) {
    background: var(
      --interim-fill,
      var(--placeholder, color-mix(in srgb, CanvasText 11%, transparent))
    ) !important;
    border-color: var(--interim-border, transparent) !important;
    border-radius: var(--interim-radius, var(--radius-s, 0.2rem));
    box-shadow: none !important;
    text-shadow: none;
  }
  ${SCOPE} meter::-webkit-meter-bar,
  ${SCOPE} meter::-webkit-meter-optimum-value,
  ${SCOPE} meter::-webkit-meter-suboptimum-value,
  ${SCOPE} meter::-webkit-meter-even-less-good-value {
    background: transparent !important;
  }
  ${SCOPE} progress::-webkit-progress-bar,
  ${SCOPE} progress::-webkit-progress-value {
    background: transparent !important;
  }
  ${SCOPE} meter::-moz-meter-bar {
    background: transparent !important;
  }
  ${SCOPE} progress::-moz-progress-bar {
    background: transparent !important;
  }
  ${SCOPE} :is(img, svg, canvas) {
    opacity: 0.16;
    filter: grayscale(1);
  }
  @keyframes framework-interim-breathe {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.62;
    }
  }
  @keyframes framework-interim-media {
    0%,
    100% {
      opacity: 0.16;
    }
    50% {
      opacity: 0.08;
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    ${SCOPE}:is(:not(:has(*)), button, a, input, select, textarea):not(img, svg, canvas),
    ${SCOPE} :is(:not(:has(*)), button, a, input, select, textarea):not(img, svg, canvas) {
      animation: framework-interim-breathe 1.8s var(--ease-move, ease-in-out)
        infinite;
    }
    ${SCOPE} :is(img, svg, canvas) {
      animation: framework-interim-media 1.8s var(--ease-move, ease-in-out)
        infinite;
    }
  }`,
});
