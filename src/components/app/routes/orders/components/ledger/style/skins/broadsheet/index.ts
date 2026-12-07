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
  &[aria-busy="true"] ul > li {
    display: grid;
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
  @media (max-width: 44rem) {
    &[aria-busy="true"] ul > li {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  &[aria-busy="true"] ul {
    display: grid;
    gap: var(--space-2);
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
