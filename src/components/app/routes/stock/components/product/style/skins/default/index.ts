import { css } from "framework";

export default () => css`
  & {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-block-size: 44px;
    padding: 8px var(--gutter);
    font-weight: 500;
  }
  & + & {
    border-block-start: 1px solid var(--pencil);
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
`;
