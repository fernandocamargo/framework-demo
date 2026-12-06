import { css } from "framework";

export default () => css`
  & {
    grid-template-columns: 3.5rem minmax(0, 1fr) 9rem 3.5rem 6rem;
    grid-template-areas: "picture name stock rating price";
    align-items: center;
    gap: 0.9rem;
    padding: 0.75rem 0.9rem;
  }
  & {
    --accent: #7cdbca;
  }
  & > hgroup a,
  & > .actions > a:not([class]) {
    color: var(--accent);
  }
  & + & {
    border-block-start: 1px solid var(--border);
  }
  & > img,
  &:not(:has(> img))::before {
    inline-size: 3.5rem;
    block-size: 3.5rem;
    border-radius: var(--radius-s);
    background: var(--surface-2);
  }
  h3 {
    font-size: inherit;
    font-weight: 600;
  }
  p {
    color: var(--muted);
    font-size: 0.9rem;
    overflow-wrap: anywhere;
  }
  [itemprop="offers"] > div {
    grid-area: stock;
    color: var(--muted);
    font-size: 0.85rem;
  }
  [itemprop="aggregateRating"] {
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  [itemprop="price"] {
    font-variant-numeric: tabular-nums;
  }
  @media (max-width: 44rem) {
    & {
      grid-template-columns: 3.5rem minmax(0, 1fr) auto;
      grid-template-areas: "picture name price" "picture stock rating";
      row-gap: 0.35rem;
    }
  }
`;
