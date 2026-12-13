import { css } from "framework";

/* The product's own sheet: its pictures in a strip, its price as the one large figure, then what people said. */
export default () => css`
  & {
    display: grid;
    grid-template-columns: 248px minmax(0, 1fr);
    grid-template-areas:
      "head head"
      "pictures offer"
      "pictures description"
      "reviews reviews";
    grid-template-rows: auto auto 1fr auto;
  }
  > header {
    grid-area: head;
  }
  > .react-aria-Group {
    grid-area: pictures;
    border-inline-end: 1px solid var(--line);
    outline-offset: -2px;
  }
  > .react-aria-Group > ul {
    display: flex;
    margin: 0;
    padding: 0;
    list-style: none;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: thin;
    scrollbar-color: var(--ink) transparent;
  }
  > .react-aria-Group li {
    flex: none;
    inline-size: 100%;
    scroll-snap-align: start;
  }
  > .react-aria-Group li + li {
    border-inline-start: 1px solid var(--pencil);
  }
  > .react-aria-Group img {
    inline-size: 100%;
    aspect-ratio: 1;
    padding: 16px;
    object-fit: contain;
  }
  > [itemprop="offers"] {
    grid-area: offer;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 20px 24px 0;
  }
  [itemprop="price"] {
    font-size: 32px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: -0.04em;
  }
  [itemprop="inventoryLevel"] {
    padding: 2px 0;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
    white-space: nowrap;
  }
  [itemprop="offers"]:has([href="https://schema.org/LimitedAvailability"])
    [itemprop="inventoryLevel"] {
    padding-inline: 6px;
    background: var(--warn-soft);
    color: var(--warn);
    font-weight: 600;
  }
  [itemprop="offers"]:has([href="https://schema.org/OutOfStock"])
    [itemprop="inventoryLevel"] {
    padding-inline: 6px;
    background: var(--danger-soft);
    color: var(--danger);
    font-weight: 600;
  }
  > [itemprop="description"] {
    grid-area: description;
    max-inline-size: 60ch;
    padding: 16px 24px 24px;
    text-wrap: pretty;
  }
  > section {
    grid-area: reviews;
  }
  &[aria-busy="true"] > .react-aria-Group > div {
    aspect-ratio: 1;
    margin: 16px;
  }
  &[aria-busy="true"] > [data-slot="offer"] {
    grid-area: offer;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 20px 24px 0;
    > span:first-child {
      font-size: 32px;
      line-height: 1;
    }
    > span:last-child {
      padding: 2px 8px;
      font-size: var(--type-caption);
      line-height: 16px;
    }
  }
  &[aria-busy="true"] > [data-slot="description"] {
    grid-area: description;
    display: grid;
    align-content: start;
    gap: 8px;
    padding: 16px 24px 24px;
    > span:last-child {
      inline-size: 72%;
    }
  }
  &[aria-busy="true"] > section {
    padding: 20px 24px 24px;
    border-block-start: 1px solid var(--line);
    > div {
      block-size: 88px;
    }
  }
  &:not(:has(> .react-aria-Group)) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "head" "offer" "description" "reviews";
  }
  @media (width < 48rem) {
    & {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas: "head" "pictures" "offer" "description" "reviews";
      grid-template-rows: none;
    }
    > .react-aria-Group {
      border-inline-end: 0;
      border-block-end: 1px solid var(--line);
    }
    > .react-aria-Group li {
      inline-size: 62%;
    }
    > [itemprop="offers"] {
      padding: 16px 16px 0;
    }
    > [itemprop="description"] {
      padding: 12px 16px 20px;
    }
  }
`;
