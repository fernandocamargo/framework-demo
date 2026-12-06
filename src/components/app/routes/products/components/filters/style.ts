import { css } from "framework";

export default () => css`
  form {
    display: grid;
    grid-template-columns: minmax(12rem, 1fr) 13rem 13rem auto;
    align-items: end;
    gap: 0.75rem;
  }
  label {
    display: grid;
    gap: 0.3rem;
    color: var(--muted);
    font-size: 0.85rem;
  }
  input,
  select,
  button {
    min-inline-size: 0;
    min-block-size: 2.5rem;
    padding: 0.5rem 0.65rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: var(--text);
    font: inherit;
  }
  button {
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 600;
    cursor: pointer;
  }
  input:focus-visible,
  select:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  @media (max-width: 56rem) {
    form {
      grid-template-columns: 1fr 1fr;
    }
    label:first-child {
      grid-column: 1 / -1;
    }
  }
  @media (max-width: 30rem) {
    form {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
