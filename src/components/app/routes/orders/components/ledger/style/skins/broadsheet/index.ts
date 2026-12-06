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
  & {
    gap: 1rem;
  }
  & > header output {
    font-style: italic;
  }
  ul[aria-label] {
    border-block-start: 3px double var(--text);
  }
  &[aria-busy="true"] ul > li {
    grid-template-columns: auto 1fr auto;
    align-items: baseline;
    gap: 0.25rem 1rem;
    padding: 0.7rem 0;
    border-block-end: 1px solid var(--text);
    font-size: 0.95rem;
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
  &[aria-busy="true"] ul {
    li {
      block-size: 2.6rem;
      border: 1px solid var(--text);
      background: var(--placeholder);
    }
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
