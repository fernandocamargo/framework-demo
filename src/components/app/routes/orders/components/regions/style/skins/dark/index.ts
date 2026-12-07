import { css } from "framework";

/* Orders by state: a map of cells. Each cell is a state, and its ground is filled by its share of the orders. */
export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    margin: 0;
  }
  figcaption {
    max-inline-size: 72ch;
    color: var(--dim);
  }
  ol {
    display: grid;
    grid-template-columns: repeat(11, minmax(0, 1fr));
    grid-template-rows: repeat(8, minmax(52px, auto));
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  &[aria-busy="true"] ol {
    min-block-size: 26rem;
    background:
      repeating-linear-gradient(
        to bottom,
        transparent 0 55px,
        var(--pencil) 55px 56px
      ),
      repeating-linear-gradient(
        to right,
        transparent 0 calc(100% / 11 - 1px),
        var(--pencil) calc(100% / 11 - 1px) calc(100% / 11)
      );
    border: 1px solid var(--pencil);
  }
  @media (min-width: 64rem) {
    &:has(> section[data-ready="true"]) {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      align-items: start;
      > figcaption {
        grid-column: 1 / -1;
      }
    }
  }
  @media (width < 48rem) {
    ol {
      gap: 2px;
      grid-template-rows: repeat(8, minmax(44px, auto));
    }
  }
  &[aria-busy="true"] > div {
    inline-size: 100%;
    block-size: 444px;
    border: 1px solid var(--line);
  }
  @media (width < 48rem) {
    &[aria-busy="true"] > div {
      block-size: 366px;
    }
  }
`;
