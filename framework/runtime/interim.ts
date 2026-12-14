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
  rules: `${SCOPE}:not([data-interim-static]), ${SCOPE} :not([data-interim-static], [data-interim-static] *),
  ${SCOPE}:not([data-interim-static])::before, ${SCOPE}:not([data-interim-static])::after,
  ${SCOPE} :not([data-interim-static], [data-interim-static] *)::before, ${SCOPE} :not([data-interim-static], [data-interim-static] *)::after {
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
  }
  ${SCOPE} :is(input, textarea)::placeholder {
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
  }
  ${SCOPE}:is(:not(:has(*)), button, a, input, select, textarea):not(img, svg, canvas),
  ${SCOPE} :is(:not(:has(*)), button, a, input, select, textarea):not(img, svg, canvas, [data-interim-static], [data-interim-static] *) {
    background: linear-gradient(90deg, var(--interim-fill, var(--placeholder, color-mix(in srgb, CanvasText 11%, transparent))), color-mix(in srgb, var(--interim-fill, var(--placeholder, Canvas)) 85%, CanvasText 15%), var(--interim-fill, var(--placeholder, color-mix(in srgb, CanvasText 11%, transparent)))) !important;
    background-size: 200% 100% !important;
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
  ${SCOPE} :is([class~="components/app/routes/products/components/product-row"], [class~="components/app/routes/orders/components/ledger/components/order"], [class~="components/app/routes/stock/components/product"], [class~="components/app/routes/stock/components/row"], [class~="components/app/routes/stock/components/figure"]),
  [aria-busy="true"] :is([class~="components/app/routes/products/components/product-row"], [class~="components/app/routes/orders/components/ledger/components/order"], [class~="components/app/routes/stock/components/product"], [class~="components/app/routes/stock/components/row"], [class~="components/app/routes/stock/components/figure"]) {
    animation: none !important;
    transition: none !important;
  }
  @keyframes framework-interim-breathe {
    to { background-position: -200% 0; }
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
    ${SCOPE} :is(:not(:has(*)), button, a, input, select, textarea):not(img, svg, canvas, [data-interim-static], [data-interim-static] *) {
      animation: framework-interim-breathe 2.2s linear
        infinite;
    }
    ${SCOPE} :is(img, svg, canvas) {
      animation: framework-interim-media 2.2s linear
        infinite;
    }
  }`,
});
