import { css } from "framework";

export default () => css`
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
