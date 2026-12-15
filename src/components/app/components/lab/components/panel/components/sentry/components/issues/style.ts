import { css } from "framework";

export default () => css`
  display: grid;
  gap: 6px;
  padding-block-start: 10px;
  border-block-start: 1px solid var(--pencil, var(--border));
  font-size: var(--type-caption, 12px);
  overflow-wrap: anywhere;

  h3 {
    margin: 0;
    font-size: inherit;
    font-weight: 600;
  }

  p {
    margin: 0;
    color: var(--dim, var(--muted));
    line-height: 1.5;
  }

  ul {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: grid;
    gap: 4px;
    padding-block: 8px;
    border-block-start: 1px solid var(--pencil, var(--border));
  }

  a {
    color: var(--spot, var(--accent));
  }

  mark {
    padding: 1px 5px;
    border: 1px solid var(--border-strong, var(--line));
    background: var(--paper-2, var(--surface-2));
    color: var(--text);
    font: 600 10px var(--mono);
  }

  code,
  li > div {
    color: var(--dim, var(--muted));
    font-size: 11px;
  }

  li > div {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 4px 10px;
    font-variant-numeric: tabular-nums;
  }
`;
