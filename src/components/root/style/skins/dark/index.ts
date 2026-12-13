import base from "@/components/root/style/skins/default";
import { css } from "framework";

/* The stock card, printed as a plate. Dark surface tokens over the default layout and controls. */
export default () => css`
  ${base()}
  & {
    --paper: oklch(0.165 0.018 var(--hue));
    --paper-2: oklch(0.235 0.022 var(--hue));
    --paper-3: oklch(0.285 0.026 var(--hue));
    --sheet: oklch(0.205 0.02 var(--hue));
    --plate: oklch(0.84 0.014 var(--hue));
    --ink: oklch(0.93 0.018 var(--hue));
    --dim: oklch(0.74 0.022 var(--hue));
    --line: oklch(0.62 0.02 var(--hue));
    --shadow-ink: oklch(0.07 0.01 var(--hue));
    --chevron: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='%23d8d4c8' stroke-width='1.5'%3E%3Cpath d='m2 4 4 4 4-4'/%3E%3C/svg%3E");
    --danger: #ff8f8f;
    --danger-soft: oklch(0.27 0.05 28);
    --warn: #ffc27a;
    --warn-soft: oklch(0.27 0.045 80);
    --ok: #8bd89a;
    --ok-soft: oklch(0.27 0.04 150);
    --map-filter: brightness(0.78) contrast(1.08) saturate(0.85);
    color-scheme: dark;
  }
  :root:has(&) {
    color-scheme: dark;
    background: oklch(0.165 0.018 var(--root-hue));
  }
`;
