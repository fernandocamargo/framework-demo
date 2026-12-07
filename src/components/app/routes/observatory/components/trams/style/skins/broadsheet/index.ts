import { css } from "framework";

export default () => css`
  & {
    display: grid;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
  }
  figure {
    display: grid;
    grid-template-areas:
      "title status"
      "map map"
      "credit credit";
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: var(--space-4);
    row-gap: var(--space-3);
    justify-self: center;
    inline-size: min(56rem, 100%);
    margin: 0;
  }
  header {
    grid-area: title;
  }
  h3 {
    font-size: var(--type-heading);
  }
  figcaption {
    color: var(--muted);
    font-size: var(--type-small);
  }
  @media (max-width: 40rem) {
    figure {
      grid-template-areas:
        "title"
        "status"
        "map"
        "credit";
      grid-template-columns: minmax(0, 1fr);
    }
  }
  figcaption {
    grid-area: credit;
  }
  a {
    color: var(--link);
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
  h3 {
    font-family: var(--serif);
    font-size: 1.7rem;
    font-weight: 400;
  }
  figcaption {
    font-style: italic;
  }
`;
