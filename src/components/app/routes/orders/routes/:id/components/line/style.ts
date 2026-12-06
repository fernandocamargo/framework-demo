import { css } from "framework";

export default () => css`
  data,
  & > :last-child {
    font-variant-numeric: tabular-nums;
  }
  & {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.6rem;
  }
  [itemprop="orderQuantity"] {
    color: var(--muted);
  }
  span[itemprop="orderedItem"] {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-inline-size: 0;
  }
  img {
    inline-size: 2.6rem;
    block-size: 2.6rem;
    flex: none;
    object-fit: contain;
    border-radius: 6px;
    background: var(--surface-2);
  }
`;
