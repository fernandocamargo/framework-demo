import { css } from "framework";

/* The tram map: a plate between two rules, with its title and its state above it and its credit below. */
export default () => css`
  & {
    min-inline-size: 0;
    margin-inline: calc(var(--gutter) * -1);
    border-block-start: 1px solid var(--line);
  }
  figure {
    display: grid;
    grid-template-areas:
      "title status"
      "map map"
      "credit credit";
    grid-template-columns: minmax(0, 1fr) min(48%, 20rem);
    margin: 0;
  }
  header {
    grid-area: title;
    padding: 14px var(--gutter);
  }
  figcaption {
    grid-area: credit;
    padding: 10px var(--gutter);
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
  }
  figcaption a {
    color: inherit;
  }
  figcaption a:hover {
    color: var(--sheet);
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
    header {
      padding-block-end: 0;
    }
  }
`;
