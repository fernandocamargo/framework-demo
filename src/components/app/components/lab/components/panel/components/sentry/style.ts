import { css } from "framework";

/* Sentry pipeline inspector inside Network lab: matches paper & ink ruled telemetry grammar. */
export default () => css`
  display: grid;
  gap: 12px;

  > p {
    margin: 0;
    color: var(--dim, var(--muted));
    font-size: var(--type-caption, 12px);
    line-height: 1.5;
  }

  > dl {
    display: grid;
    margin: 0;
    border-block: 1px solid var(--pencil, var(--border));
    font-size: var(--type-caption, 12px);
  }
  > dl > div {
    display: grid;
    grid-template-columns: 88px minmax(0, 1fr);
    align-items: baseline;
    gap: 8px;
    padding: 7px 0;
    border-block-end: 1px solid var(--pencil, var(--border));
  }
  > dl > div:last-child {
    border-block-end: 0;
  }
  > dl dt {
    color: var(--dim, var(--muted));
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  > dl dd {
    margin: 0;
    color: var(--text);
    font-family: var(--mono);
    font-size: 12px;
    overflow-wrap: anywhere;
  }
  > dl dd[data-state] {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    &::before {
      content: "";
      inline-size: 6px;
      block-size: 6px;
      flex: none;
      background: var(--sheet, var(--surface));
      border: 1.5px solid var(--dim, var(--muted));
    }
  }
  > dl dd[data-state="loaded"] {
    color: var(--ok);
    font-weight: 600;
    &::before {
      background: var(--ok);
      border-color: var(--ok);
    }
  }
  > dl dd[data-state="unconfigured"] {
    color: var(--warn);
    &::before {
      background: var(--warn);
      border-color: var(--warn);
    }
  }

  > menu {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  > menu > li > button {
    inline-size: 100%;
    padding-inline: 8px;
    font-size: var(--type-caption, 12px);
    white-space: normal;
    text-align: center;
  }

  > ol {
    display: grid;
    gap: 0;
    margin: 0;
    padding: 0;
    list-style: none;
    border-block-start: 1px solid var(--pencil, var(--border));
  }
  > ol > li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 4px 10px;
    padding: 8px 0;
    border-block-end: 1px solid var(--pencil, var(--border));
    font-size: var(--type-caption, 12px);
  }
  > ol > li:last-child {
    border-block-end: 0;
  }
  > ol > li[data-empty] {
    grid-template-columns: minmax(0, 1fr);
    color: var(--dim, var(--muted));
    line-height: 1.5;
  }
  > ol > li > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }
  > ol > li mark {
    padding: 1px 5px;
    border: 1px solid var(--border-strong, var(--line));
    background: var(--paper-2, var(--surface-2));
    color: var(--text);
    font-family: var(--mono);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  > ol > li mark[data-surface="handler"] {
    border-color: var(--warn);
    background: var(--warn-soft);
    color: var(--warn);
  }
  > ol > li mark[data-surface="read"] {
    border-color: var(--spot, var(--accent));
    background: var(--paper-2, var(--surface-2));
    color: var(--spot, var(--accent));
  }
  > ol > li mark[data-surface="render"] {
    border-color: var(--danger);
    background: var(--danger-soft);
    color: var(--danger);
  }
  > ol > li code {
    color: var(--ok);
    font-family: var(--mono);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.03em;
  }
  > ol > li > time {
    color: var(--dim, var(--muted));
    font-size: 11px;
    font-variant-numeric: tabular-nums;
  }
  > ol > li > span {
    grid-column: 1 / -1;
    color: var(--text);
    font-family: var(--mono);
    font-size: 12px;
    line-height: 1.45;
    overflow-wrap: anywhere;
  }
`;
