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
    gap: var(--space-3);
  }
  [itemprop="orderQuantity"] {
    color: var(--muted);
  }
  span[itemprop="orderedItem"] {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-inline-size: 0;
  }
  img {
    inline-size: 40px;
    block-size: 40px;
    flex: none;
    object-fit: contain;
    border-radius: var(--radius-xs);
    background: var(--surface-2);
  }
`;
