import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface);
  }
  figure {
    display: grid;
    grid-template-areas:
      "title status"
      "map map"
      "credit credit";
    grid-template-columns: minmax(0, 1fr) min(48%, 20rem);
    gap: var(--space-3);
    margin: 0;
  }
  header {
    grid-area: title;
    align-self: center;
  }
  figcaption {
    grid-area: credit;
    color: var(--subtle);
    font: 500 var(--type-caption) / 1.5 var(--mono);
    overflow-wrap: anywhere;
  }
  @media (width <= 40rem) {
    figure {
      grid-template-areas:
        "title"
        "status"
        "map"
        "credit";
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
