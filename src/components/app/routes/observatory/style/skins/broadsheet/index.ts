import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-5);
  }
  & > h2 {
    font-size: var(--type-title);
    line-height: 1.2;
    letter-spacing: -0.6px;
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
    border-radius: 0;
  }
  h2 {
    font-family: var(--sans);
    font-size: 0.95rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    padding-block-start: 0.5rem;
    border-block-start: 5px solid var(--text);
  }
`;
