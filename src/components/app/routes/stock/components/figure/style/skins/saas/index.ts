import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-2);
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  dt {
    color: var(--subtle);
    font-size: var(--type-caption);
  }
  dd {
    font-size: var(--type-value);
    line-height: 1.15;
    letter-spacing: -0.04em;
    overflow-wrap: anywhere;
  }
`;
