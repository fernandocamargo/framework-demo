import { css } from "framework";

export default () => css`
  [itemprop="orderDelivery"] {
    padding-block: 0.75rem;
    border-block: 1px solid var(--border);
    font-size: 0.9rem;
  }
  address {
    font-style: normal;
    line-height: 1.5;
  }
  [itemprop="addressCountry"] {
    display: block;
    color: var(--muted);
  }
  address p {
    margin: 0;
    color: var(--muted);
    font-size: 0.82rem;
  }
  ol {
    display: grid;
    gap: 0.75rem;
    padding: 0;
    list-style: none;
  }
  [itemprop="acceptedOffer"] {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    color: var(--muted);
  }
  [itemprop="price"] {
    color: var(--text);
    font-size: 1.2rem;
    font-weight: 700;
  }
  data {
    font-variant-numeric: tabular-nums;
  }
`;
