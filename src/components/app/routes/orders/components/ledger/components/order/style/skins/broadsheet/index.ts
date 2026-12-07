import { css } from "framework";

export default () => css`
  & {
    display: grid;
    [itemprop="acceptedOffer"] {
      font-weight: 500;
    }
  }
  @media (max-width: 44rem) {
    & {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  & {
    grid-template-columns: auto 1fr auto;
    align-items: baseline;
    gap: 0.25rem 1rem;
    padding: 0.7rem 0;
    border-block-end: 1px solid var(--text);
    font-size: 0.95rem;
    a {
      font-family: var(--sans);
      font-size: 0.74rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
    [itemprop="customer"] {
      font-style: italic;
    }
    [itemprop="orderDelivery"] {
      grid-column: 2;
      color: var(--muted);
      font-size: 0.86rem;
    }
    [itemprop="acceptedOffer"] {
      font-family: var(--serif);
    }
    & > span:not([itemprop]) {
      color: var(--muted);
      font-size: 0.82rem;
    }
  }
  @media (max-width: 44rem) {
    [itemprop="orderDelivery"] {
      grid-column: 1 / -1;
    }
  }
`;
