import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-4);
  }
  & > :is(nav, p) > a:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  & > nav > [aria-disabled="true"] {
    opacity: 1;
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
    gap: 1.25rem;
  }
  &[aria-busy="true"]:not([inert]) > header {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: 0.75rem;
    padding-block-start: 0.5rem;
    border-block-start: 5px solid var(--text);
    h2 {
      font-family: var(--sans);
      font-size: 0.95rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    p {
      color: var(--muted);
      font-style: italic;
    }
    .react-aria-Link:has(> [itemtype="https://schema.org/CreateAction"]) {
      background: var(--text);
      color: var(--surface);
      box-shadow: 3px 3px 0 var(--accent);
    }
  }
  ul[aria-label] {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15.5rem, 1fr));
    border-block-start: 1px solid var(--text);
    border-inline-start: 1px solid var(--text);
  }
  & > p:not([role]) {
    display: grid;
    justify-items: center;
    gap: 0.5rem;
    padding: 3rem 1rem;
    border: 1px solid var(--text);
    font-size: 1.15rem;
    font-style: italic;
  }
  nav {
    font-family: var(--sans);
    font-size: 0.74rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  ul[aria-label] {
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;
