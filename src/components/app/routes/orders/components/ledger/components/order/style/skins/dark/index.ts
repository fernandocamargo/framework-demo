import { css } from "framework";

export default () => css`
  & {
    color-scheme: dark;
    color: var(--text);
  }

  & {
    grid-template-columns: minmax(6rem, auto) minmax(9rem, 1fr) minmax(
        10rem,
        1.3fr
      ) auto auto;
    align-items: center;
    gap: 0.75rem;
    padding: 0.7rem 1rem;
    border-block-start: 1px solid var(--border);
    font-size: 0.92rem;
    &:first-child {
      border-block-start: 0;
    }
    [itemprop="orderNumber"] {
      font-weight: 700;
      font-variant-numeric: tabular-nums;
    }
    [itemprop="addressRegion"] {
      font-weight: 600;
    }
    [itemprop="acceptedOffer"] {
      font-variant-numeric: tabular-nums;
    }
  }
  @media (max-width: 44rem) {
    & {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.4rem;
    }
  }
  @media (max-width: 44rem) {
    [itemprop="orderDelivery"] {
      grid-column: 1 / -1;
    }
  }
`;
