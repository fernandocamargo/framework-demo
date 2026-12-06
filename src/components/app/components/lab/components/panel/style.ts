import { css } from "framework";

export default () => css`
  position: fixed;
  inset-block: 1rem;
  inset-inline-end: 1rem;
  z-index: 200;
  inline-size: min(30rem, calc(100vw - 2rem));
  overflow: auto;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 1rem 3rem rgb(0 0 0 / 20%);
  > header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
  }
  h2 {
    margin: 0;
  }
  > label {
    display: block;
    margin-block: 1rem;
  }
  input[type="range"] {
    display: block;
    inline-size: 100%;
  }
  output,
  time {
    font-variant-numeric: tabular-nums;
  }
  fieldset {
    margin-block: 1rem;
  }
  fieldset label {
    display: inline-flex;
    gap: 0.25rem;
    margin-inline-end: 1rem;
  }
  menu {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 0;
    list-style: none;
  }
  [role="tablist"] {
    display: flex;
    gap: 1rem;
    border-block-end: 1px solid var(--border);
  }
  [role="tab"] {
    padding-block: 0.5rem;
    cursor: pointer;
  }
  [role="tab"][aria-selected="true"] {
    border-block-end: 2px solid currentColor;
  }
  ol {
    padding: 0;
    list-style: none;
  }
  ol li {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.25rem 0.75rem;
    padding-block: 0.5rem;
    border-block-end: 1px solid var(--border);
  }
  ol li > span:last-child {
    grid-column: 1 / -1;
    overflow-wrap: anywhere;
  }
`;
