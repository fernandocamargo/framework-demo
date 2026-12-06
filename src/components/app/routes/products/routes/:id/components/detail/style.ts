import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: 1rem;
  }
  header .react-aria-Heading {
    font-size: 1.5rem;
    letter-spacing: -0.02em;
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
    gap: 0.5rem;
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
    gap: 0.75rem;
  }
  [itemprop="price"] {
    font-size: 1.3rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  [itemprop="inventoryLevel"] {
    padding: 0.15rem 0.6rem;
    border-radius: 1rem;
    background: var(--surface-2);
    color: var(--muted);
    font-size: 0.85rem;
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

  header {
    padding-inline-end: 5rem;
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 1rem;
  }

  hgroup p {
    color: var(--muted);
    text-transform: capitalize;
  }
`;
