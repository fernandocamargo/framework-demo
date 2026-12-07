import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: 4ch minmax(0, 1fr) auto;
    align-items: center;
    gap: 14px;
    min-block-size: 60px;
    padding: 8px 24px;
  }
  & + & {
    border-block-start: 1px solid var(--pencil);
  }
  [itemprop="orderQuantity"] {
    color: var(--dim);
    font-size: 13px;
  }
  span[itemprop="orderedItem"] {
    display: flex;
    align-items: center;
    gap: 14px;
    min-inline-size: 0;
    font-weight: 600;
  }
  span[itemprop="orderedItem"] a {
    overflow: hidden;
    text-decoration: none;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  img {
    flex: none;
    inline-size: 40px;
    block-size: 40px;
    border: 1px solid var(--pencil);
    background: var(--sheet);
    object-fit: contain;
  }
  > :last-child {
    font: 600 13px / 1 var(--mono);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  @media (width < 48rem) {
    & {
      padding-inline: 16px;
    }
  }
`;
