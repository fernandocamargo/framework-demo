import { css } from "framework";

export default () => css`
  display: grid;
  gap: 12px;
  color: var(--text);
  font-size: var(--type-caption, 12px);
  > p {
    margin: 0;
    color: var(--dim, var(--muted));
    line-height: 1.5;
  }
  > dl {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin: 0;
  }
  > dl > div {
    padding: 6px 8px;
    border: 1px solid var(--pencil, var(--border));
    background: var(--paper-2, var(--surface-2));
  }
  > dl > div:last-child {
    grid-column: 1 / -1;
  }
  dt {
    color: var(--dim, var(--muted));
  }
  dd {
    margin: 0;
    font-family: var(--mono);
    overflow-wrap: anywhere;
  }
  > button {
    justify-self: start;
  }
  > ol {
    margin: 0;
    padding: 0;
    list-style: none;
    border-block-start: 1px solid var(--pencil, var(--border));
  }
  li {
    padding: 8px 0;
    border-block-end: 1px solid var(--pencil, var(--border));
    overflow-wrap: anywhere;
  }
  li p {
    margin: 4px 0;
  }
  li time {
    color: var(--dim, var(--muted));
  }
  li span {
    display: inline-block;
    margin: 2px 4px 2px 0;
    padding: 2px 5px;
    background: var(--paper-2, var(--surface-2));
  }
`;
