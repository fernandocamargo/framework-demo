import { css } from "framework";

export default () => css`
  & {
    font-family: var(--serif), serif;
    font-size: 0.8rem;
  }
  & > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }
  form {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    gap: 0.5rem;
    flex-basis: 100%;
  }
  label {
    display: grid;
    gap: 0.2rem;
    min-width: 0;
  }
  input {
    box-sizing: border-box;
    width: 10rem;
    max-width: 100%;
    padding: 0.3rem 0.5rem;
    border: 1px solid var(--text);
    border-radius: 0;
    background: var(--surface);
    color: var(--text);
    font: inherit;
  }
  input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  [role="alert"] {
    color: var(--text);
    font-weight: 700;
  }
  img {
    border: 1px solid var(--text);
    object-fit: cover;
    filter: grayscale(1);
  }
  button {
    padding: 0.2rem 0.35rem;
    border: 0;
    border-block-end: 1px solid currentColor;
    background: transparent;
    color: var(--text);
    cursor: pointer;
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  button[data-pending] {
    opacity: 0.6;
    cursor: wait;
  }
  &[aria-busy="true"] {
    color: var(--muted);
  }
`;
