import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-4);
  }
  header .react-aria-Heading {
    font-size: var(--type-heading);
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: -0.2px;
  }
  .react-aria-Group {
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    border-radius: var(--radius-s);
  }
  .react-aria-Group img {
    inline-size: 11rem;
    block-size: 11rem;
    border-radius: var(--radius-s);
    background: var(--surface-2);
    object-fit: contain;
  }
  .react-aria-Group ul {
    display: flex;
    gap: var(--space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .react-aria-Group li {
    flex: none;
    scroll-snap-align: start;
  }
  [itemprop="offers"] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
  }
  [itemprop="price"] {
    font-size: var(--type-heading);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  [itemprop="inventoryLevel"] {
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-s);
    background: var(--surface-2);
    color: var(--muted);
    font-size: var(--type-small);
  }
  [itemprop="offers"]:has([href="https://schema.org/OutOfStock"])
    [itemprop="inventoryLevel"] {
    background: var(--danger-soft);
    color: var(--danger);
  }
  [itemprop="offers"]:has([href="https://schema.org/LimitedAvailability"])
    [itemprop="inventoryLevel"] {
    background: var(--warn-soft);
    color: var(--warn);
  }

  header > button {
    position: absolute;
    inset-block-start: 1rem;
    inset-inline-end: 1rem;
  }

  header {
    padding-inline-end: 5rem;
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: var(--space-4);
  }

  hgroup p {
    color: var(--muted);
    text-transform: capitalize;
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  hgroup {
    display: flex;
    flex-direction: column-reverse;
    gap: 0.3rem;
    .react-aria-Heading {
      font-size: 2.3rem;
    }
    p {
      color: var(--accent);
      font-family: var(--sans);
      font-size: 0.7rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
  }
  .react-aria-Group ul {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    li {
      flex: none;
      scroll-snap-align: start;
    }
    img {
      inline-size: 12rem;
      block-size: 12rem;
      border: 1px solid var(--text);
      border-radius: 0;
      object-fit: cover;
      filter: grayscale(1) contrast(1.2);
      mix-blend-mode: multiply;
    }
  }
  [itemprop="offers"] {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.75rem;
    padding-block: 0.4rem;
    border-block: 1px solid var(--text);
  }
  [itemprop="price"] {
    font-size: 1.9rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  [itemprop="inventoryLevel"] {
    font-style: italic;
  }
  [itemprop="offers"]:has(
      [itemprop="availability"][href="https://schema.org/LimitedAvailability"]
    )
    [itemprop="inventoryLevel"] {
    color: var(--warn);
  }
  [itemprop="offers"]:has(
      [itemprop="availability"][href="https://schema.org/OutOfStock"]
    )
    [itemprop="inventoryLevel"] {
    color: var(--accent);
    font-weight: 700;
  }
  [itemprop="description"] {
    font-size: 1.08rem;
    line-height: 1.6;
    &::first-letter {
      float: left;
      padding: 0.06em 0.1em 0 0;
      color: var(--accent);
      font-size: 3.6em;
      font-weight: 700;
      line-height: 0.8;
    }
  }

  & > header {
    padding-block-end: 0.6rem;
    border-block-end: 3px double var(--text);
  }
`;
