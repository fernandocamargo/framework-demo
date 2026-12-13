import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  & > header output {
    color: var(--muted);
  }
  ul[aria-label] {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  & > p:not([role]) {
    padding: var(--space-7) var(--space-4);
  }
  nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-4);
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
    gap: 1rem;
  }
  & > header output {
    font-style: italic;
  }
  ul[aria-label] {
    border-block-start: 3px double var(--text);
  }
  & > p:not([role]) {
    border: 1px solid var(--text);
    font-size: 1.15rem;
    font-style: italic;
    text-align: center;
  }
  nav {
    font-family: var(--sans);
    font-size: 0.74rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  a {
    color: var(--accent);
  }
  a:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  [data-disabled] {
    opacity: 0.55;
    cursor: default;
  }
  @media (max-width: 44rem) {
  }
`;
