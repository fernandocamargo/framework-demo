import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    padding: var(--space-4);
    overflow-x: auto;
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
  > section > output {
    font-size: var(--type-caption);
  }
  thead th {
    background: var(--surface-2);
    color: var(--subtle);
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  > section[aria-busy="true"] > svg {
    display: block;
    margin-block-start: var(--space-2);
    fill: var(--placeholder);
  }
`;
