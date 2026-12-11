import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-4);
  }
  h2 {
    font: 500 var(--type-heading) / 1.4 var(--heading);
    letter-spacing: -0.2px;
  }
  header,
  footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-4);
  }
  fieldset {
    border: 0;
    padding: 0;
    margin-block: var(--space-4);
  }
  fieldset:not([hidden]) {
    display: grid;
    gap: var(--space-3);
  }
  > ol {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-5);
    padding-inline-start: var(--space-4);
    color: var(--muted);
  }
  [aria-current="step"] {
    color: var(--text);
    font-weight: 700;
  }
  label {
    display: flex;
    align-items: center;
    min-block-size: 44px;
    gap: var(--space-2);
  }
  select,
  input[type="number"] {
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: inherit;
    font: inherit;
  }
  table {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }
  th,
  td {
    padding: var(--space-2) var(--space-3);
    text-align: start;
    border-block-end: 1px solid var(--border);
  }
  [role="alert"] {
    background: var(--danger-soft);
    color: var(--danger);
  }
  [role="alertdialog"] {
    position: static;
    inline-size: auto;
    margin: 0;
    display: grid;
    gap: var(--space-4);
    padding: var(--space-4);
    border: 1px solid var(--border-strong);
    color: inherit;
  }
  h2 {
    font-family: var(--sans);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  table {
    border-block-start: 2px solid var(--text);
  }
`;
