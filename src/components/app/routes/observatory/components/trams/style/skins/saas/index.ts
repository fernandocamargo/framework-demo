import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  figure {
    display: grid;
    grid-template-areas: "title status" "map map" "credit credit";
    grid-template-columns: minmax(0, 1fr) min(48%, 20rem);
    gap: var(--space-3);
    margin: 0;
  }
  header {
    grid-area: title;
  }
  figcaption {
    grid-area: credit;
    color: var(--subtle);
    font-size: var(--type-small);
  }
  @media (width < 40rem) {
    figure {
      grid-template-areas: "title" "status" "map" "credit";
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
