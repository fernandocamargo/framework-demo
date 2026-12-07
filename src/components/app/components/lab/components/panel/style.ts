import { css } from "framework";

export default () => css`
  position: fixed;
  inset-block: calc(var(--header) + 8px) calc(var(--footer) + 8px);
  inset-inline-end: 1rem;
  z-index: 200;
  inline-size: min(30rem, calc(100vw - 2rem));
  overflow: auto;
  padding: var(--space-4);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  background: var(--sheet, var(--surface-3));
  color: var(--text);
  box-shadow: var(--shadow);
  > header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-4);
  }
  h2 {
    margin: 0;
    font-size: var(--type-panel, var(--type-heading));
    font-weight: var(--weight-panel, 500);
    line-height: var(--lh, 1.4);
    letter-spacing: var(--tracking-panel, normal);
  }
  > label {
    display: block;
    margin-block: var(--space-4);
  }
  input[type="range"] {
    display: block;
    min-block-size: 44px;
    inline-size: 100%;
  }
  output,
  time {
    font-variant-numeric: tabular-nums;
  }
  fieldset {
    margin-block: var(--space-4);
  }
  fieldset label {
    display: inline-flex;
    align-items: center;
    min-block-size: 44px;
    gap: var(--space-1);
    margin-inline-end: var(--space-4);
  }
  menu {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    padding: 0;
    list-style: none;
  }
  [role="tablist"] {
    display: flex;
    gap: var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  [role="tab"] {
    min-block-size: 44px;
    color: var(--muted);
    font-size: var(--type-small);
    padding-block: var(--space-2);
    cursor: pointer;
  }
  [role="tab"][aria-selected="true"] {
    border-block-end: 2px solid var(--accent);
    color: var(--text);
  }
  ol {
    padding: 0;
    list-style: none;
  }
  ol li {
    font-size: var(--type-small);
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-1) var(--space-3);
    padding-block: var(--space-2);
    border-block-end: 1px solid var(--border);
  }
  ol li > span:last-child {
    grid-column: 1 / -1;
    overflow-wrap: anywhere;
  }
`;
