import { css } from "framework";

export default () => css`
  > button {
    position: relative;
    padding: var(--space-2) 14px;
    cursor: pointer;
  }
  > button > data {
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    min-inline-size: 1.25em;
    border-radius: var(--radius-full);
    background: var(--accent);
    color: var(--on-accent);
    font-size: var(--type-caption);
    font-variant-numeric: tabular-nums;
    text-align: center;
    pointer-events: none;
  }
  &[data-loading] {
    position: fixed;
    inset-block: calc(var(--header) + 8px) calc(var(--footer) + 8px);
    inset-inline-end: 1rem;
    z-index: 200;
    display: grid;
    align-content: start;
    inline-size: min(30rem, calc(100vw - 2rem));
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    background: var(--sheet, var(--surface-3));
    color: var(--text);
    box-shadow: var(--shadow);
  }
  &[data-loading] > [data-slot="loading-head"] {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
  }
  &[data-loading] [data-slot="loading-title"] {
    margin: 0;
    font-size: var(--type-panel, var(--type-heading));
    font-weight: var(--weight-panel, 700);
    line-height: var(--lh, 1.3);
  }
  &[data-loading] [data-slot="loading-status"] {
    color: var(--dim, var(--muted));
    font-size: var(--type-caption, 12px);
  }
`;
