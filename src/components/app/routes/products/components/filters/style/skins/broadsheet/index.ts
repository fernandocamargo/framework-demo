import { css } from "framework";

export default () => css`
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
