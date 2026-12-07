import { css } from "framework";

export default () => css`
  & {
    transition: background-color var(--touch) linear;
  }
  &:is(:hover, :focus-within) {
    background: var(--paper-2);
  }
  th,
  td {
    padding: 8px 12px;
    border-block-end: 1px solid var(--pencil);
    color: var(--ink);
    font-size: var(--type-text);
    font-weight: 400;
    text-align: end;
    white-space: nowrap;
  }
  td {
    font-family: var(--mono);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.01em;
  }
  td > data,
  td > span > data {
    font-size: 1em;
  }
  &:last-child :is(th, td) {
    border-block-end-color: var(--line);
  }
  /* The folder's shared sheet narrows the cells of a phone. The edge cells keep the gutter. */
  && > th {
    padding-inline-start: var(--gutter);
    text-align: start;
  }
  && > td:last-child {
    padding-inline-end: var(--gutter);
  }
  th > a {
    display: inline-flex;
    align-items: center;
    min-block-size: var(--control);
    font-weight: 600;
    text-decoration: none;
  }
  td:has(meter) > span {
    display: inline-grid;
    grid-template-columns: 5ch 96px;
    align-items: center;
    gap: 10px;
  }
  meter {
    inline-size: 96px;
  }
`;
