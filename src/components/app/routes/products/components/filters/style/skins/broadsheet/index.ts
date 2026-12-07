import { css } from "framework";

export default () => css`
  form {
    display: grid;
    grid-template-columns: minmax(12rem, 1fr) minmax(9rem, 13rem) minmax(
        9rem,
        13rem
      ) auto;
    align-items: end;
    gap: var(--space-3);
  }
  label {
    display: grid;
    gap: var(--space-1);
    color: var(--muted);
    font-size: var(--type-small);
  }
  input,
  select,
  button {
    min-inline-size: 0;
    min-block-size: 44px;
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--border-strong);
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
    &:hover {
      background: var(--accent-hover);
      color: var(--on-accent-hover);
    }
    &:active {
      background: var(--accent-pressed);
      color: var(--on-accent);
    }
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
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  form {
    display: grid;
    grid-template-columns: minmax(12rem, 1fr) 13rem 13rem auto;
    gap: 0.5rem 1.5rem;
    align-items: end;
  }
  @media (max-width: 44rem) {
    form {
      grid-template-columns: 1fr 1fr;
    }
    label:first-child {
      grid-column: 1 / -1;
    }
  }

  label {
    color: var(--text);
    font-family: var(--sans);
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  input,
  select {
    border: 0;
    border-block-end: 1.5px solid var(--text);
    border-radius: 0;
    background: transparent;
    font-family: var(--serif);
  }
  button {
    border: 1.5px solid var(--text);
    border-radius: 0;
    background: var(--text);
    color: var(--surface);
    font-family: var(--sans);
    text-transform: uppercase;
  }
  @media (max-width: 30rem) {
    form {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
