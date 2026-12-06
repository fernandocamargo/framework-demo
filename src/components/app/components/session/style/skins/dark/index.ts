import { css } from "framework";

export default () => css`
  & {
    font-size: 0.8rem;
  }
  & > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem;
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
    border: 1px solid var(--border);
    border-radius: var(--radius-s);
    background: var(--surface-2);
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
    border: 1px solid var(--border);
    border-radius: 50%;
    object-fit: cover;
  }
  button {
    padding: 0.3rem 0.5rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-s);
    background: var(--surface);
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
