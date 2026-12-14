import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-2);
    margin-block-end: var(--space-3);
  }
  > header > a,
  > [data-trades-body] > output {
    font-size: var(--type-caption);
  }
  thead th {
    white-space: nowrap;
    background: var(--surface-2);
    color: var(--subtle);
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  > [data-trades-body][aria-busy="true"] > svg {
    display: block;
    margin-block-start: var(--space-2);
    fill: var(--placeholder);
  }
`;
