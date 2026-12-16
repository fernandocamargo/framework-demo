import { css } from "framework";

export default () => css`
  & {
    block-size: 37px;
  }
  td {
    padding: 8px var(--space-3);
    border-block-end: 1px solid var(--border);
    text-align: end;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-variant-numeric: tabular-nums;
  }
  td :is(data, time) {
    color: var(--text);
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.4;
  }
  &:last-child td {
    border-block-end: 0;
  }
  td:first-child {
    padding-inline-start: var(--space-3);
    text-align: start;
  }
  td:first-child time {
    color: var(--subtle);
  }
  td:last-child {
    padding-inline-end: var(--space-3);
  }
`;
