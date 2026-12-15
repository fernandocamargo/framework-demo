import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    padding: var(--space-3) var(--space-4);
    background: var(--surface);
    overflow-wrap: anywhere;
  }
  dt {
    color: var(--subtle);
    font: 600 0.75rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  dd {
    margin: var(--space-2) 0 0;
    font: 650 clamp(1.75rem, 3vw, 3rem) / 1 var(--heading);
    font-variant-numeric: tabular-nums;
  }
  dd > data {
    font: inherit;
  }
`;
