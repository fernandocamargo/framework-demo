import { css } from "framework";

export default () => css`
  & {
    block-size: 37px;
  }
  td {
    padding: 8px 12px;
    border-block-end: 1px solid var(--pencil);
    text-align: end;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  td :is(data, time) {
    color: var(--ink);
    font-size: 13px;
  }
  &:last-child td {
    border-block-end-color: var(--line);
  }
  td:first-child {
    padding-inline-start: var(--gutter);
    text-align: start;
  }
  td:first-child time {
    color: var(--dim);
  }
  td:last-child {
    padding-inline-end: var(--gutter);
  }
`;
