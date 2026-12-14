import { css } from "framework";

/* Opt-in render-cycle observer inside Network lab: paper & ink ledger with --spot signal. */
export default () => css`
  display: grid;
  gap: 12px;

  > p {
    margin: 0;
    color: var(--dim, var(--muted));
    font-size: var(--type-caption, 12px);
    line-height: 1.5;
  }

  > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-block: 8px;
    border-block: 1px solid var(--pencil, var(--border));
  }

  > div > label {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: var(--text);
    font-size: var(--type-caption, 12px);
    font-weight: 600;
    cursor: pointer;
  }

  > div > button {
    min-block-size: 30px;
    padding: 0 10px;
    font-size: var(--type-caption, 12px);
  }

  > dl {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin: 0;
    font-size: var(--type-caption, 12px);
  }

  > dl > div {
    display: grid;
    gap: 2px;
    padding: 6px 8px;
    border: 1px solid var(--pencil, var(--border));
    background: var(--paper-2, var(--surface-2));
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
    font-variant-numeric: tabular-nums;
  }

  > dl dd[data-active="true"] {
    color: var(--spot, var(--accent));
    font-weight: 600;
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
    gap: 8px;
    padding: 7px 0;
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

  > ol > li > code {
    color: var(--text);
    font-family: var(--mono);
    font-size: 12px;
    overflow-wrap: anywhere;
  }

  > ol > li > data {
    color: var(--spot, var(--accent));
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`;
