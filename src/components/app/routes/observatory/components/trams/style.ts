import { css } from "framework";

export default () => css`
  & {
    display: grid;
    padding: clamp(0.75rem, 2.4vw, 1.25rem);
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
    column-gap: 1rem;
    row-gap: 0.65rem;
    justify-self: center;
    inline-size: min(56rem, 100%);
    margin: 0;
  }
  header {
    grid-area: title;
  }
  h3 {
    font-size: 1.15rem;
  }
  figcaption {
    color: var(--muted);
    font-size: 0.85rem;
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
    color: var(--accent);
  }
`;
