import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: 1rem;
  }
  header,
  footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1rem;
  }
  fieldset {
    border: 0;
    padding: 0;
    margin-block: 1rem;
  }
  fieldset:not([hidden]) {
    display: grid;
    gap: 0.75rem;
  }
  .steps {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    padding-inline-start: 1rem;
    color: var(--muted);
  }
  [aria-current="step"] {
    color: var(--text);
    font-weight: 700;
  }
  label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  select,
  input[type="number"] {
    padding: 0.5rem;
    border: 1px solid var(--border);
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
    padding: 0.5rem;
    text-align: start;
    border-block-end: 1px solid var(--border);
  }
  [role="alert"] {
    color: var(--danger);
  }
  [role="alertdialog"] {
    display: grid;
    gap: 1rem;
    padding: 1rem;
    border: 1px solid var(--border);
  }
`;
