import { css } from "framework";

export default () => css`
  & {
    transition: background-color var(--touch) linear;
  }
  &:hover {
    background: var(--paper-2);
  }
  th,
  td {
    padding: 8px 12px;
    border-block-end: 1px solid var(--pencil);
    color: var(--ink);
    text-align: end;
    white-space: nowrap;
  }
  td > data {
    font-size: 13px;
  }
  &:last-child :is(th, td) {
    border-block-end-color: var(--line);
  }
  th {
    padding-inline-start: var(--gutter);
    font: 600 13px / 20px var(--mono);
    text-align: start;
  }
  th > span {
    display: block;
    color: var(--dim);
    font: 400 var(--type-caption) / 16px var(--sans);
  }
  td:last-child {
    padding-inline-end: var(--gutter);
  }
  meter {
    inline-size: 96px;
    margin-inline-start: 10px;
  }
`;
