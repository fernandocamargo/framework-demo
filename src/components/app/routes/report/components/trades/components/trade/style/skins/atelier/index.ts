import { css } from "framework";

export default () => css`
  & {
    block-size: 37px;
  }
  td {
    padding: 8px var(--space-2);
    border-block-end: 1px solid var(--pencil);
    text-align: end;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  td :is(data, time) {
    color: var(--ink);
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.4;
  }
  &:last-child td {
    border-block-end-color: var(--line);
  }
  td:first-child {
    padding-inline-start: var(--space-2);
    text-align: start;
  }
  td:first-child time {
    color: var(--dim);
  }
  td:last-child {
    padding-inline-end: var(--space-2);
  }
`;
