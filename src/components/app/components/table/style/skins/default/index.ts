import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    max-inline-size: none;
    margin-inline: calc(var(--gutter) * -1);
    overflow-x: auto;
    outline-offset: -2px;
  }
  > table {
    min-inline-size: 42rem;
  }
  > table caption {
    padding: 32px var(--gutter) 12px;
    text-align: start;
    font: 700 var(--type-text) / var(--lh) var(--heading);
  }
  > table thead th {
    padding: 8px 12px;
    border-block: 1px solid var(--line);
    text-align: end;
    white-space: nowrap;
  }
  > table thead th:first-child {
    padding-inline-start: var(--gutter);
    text-align: start;
  }
  > table thead th:last-child {
    padding-inline-end: var(--gutter);
  }
`;
