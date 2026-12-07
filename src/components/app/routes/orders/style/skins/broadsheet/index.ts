import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  & {
    gap: 1.5rem;
  }
  h2 {
    font-family: var(--sans);
    font-size: 0.95rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }
  & > header {
    padding-block-start: 0.5rem;
    border-block-start: 5px solid var(--text);
  }
  & > p[role="note"] {
    padding: 2rem 1rem;
    border: 1px solid var(--text);
    font-size: 1.15rem;
    font-style: italic;
  }
`;
