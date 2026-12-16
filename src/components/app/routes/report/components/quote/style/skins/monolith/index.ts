import { css } from "framework";

export default () => css`
  & {
    transition: background-color var(--touch) var(--ease);
  }
  &:hover {
    background: var(--surface-2);
  }
  th,
  td {
    padding: 8px var(--space-3);
    border-block-end: 1px solid var(--border);
    color: var(--text);
    text-align: end;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  td > data {
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.4;
  }
  &:last-child :is(th, td) {
    border-block-end: 0;
  }
  th {
    padding-inline-start: var(--space-3);
    font: 600 13px / 20px var(--mono);
    text-align: start;
  }
  th > span {
    display: block;
    color: var(--subtle);
    font: 400 var(--type-caption) / 16px var(--sans);
  }
  td:last-child {
    padding-inline-end: var(--space-3);
  }
  meter {
    inline-size: 96px;
    margin-inline-start: 10px;
    border-radius: 0px;
    accent-color: var(--accent);
  }
`;
