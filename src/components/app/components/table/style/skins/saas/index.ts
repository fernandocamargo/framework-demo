import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow-x: auto;
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
    outline-offset: -2px;
  }
  > table {
    min-inline-size: 36rem;
  }
  caption {
    padding: var(--space-4);
    color: var(--text);
    font-weight: 650;
    text-align: start;
  }
  thead th {
    padding: 9px var(--space-3);
    background: var(--surface-2);
    color: var(--subtle);
    font-size: 11px;
    font-weight: 650;
    letter-spacing: 0.06em;
    text-align: end;
    text-transform: uppercase;
    white-space: nowrap;
    &:first-child {
      text-align: start;
    }
  }
  tbody > tr {
    transition: background-color var(--touch) var(--ease);
    &:is(:hover, :focus-within) {
      background: var(--surface-2);
    }
    &:last-child > :is(th, td) {
      border-block-end: 0;
    }
  }
`;
