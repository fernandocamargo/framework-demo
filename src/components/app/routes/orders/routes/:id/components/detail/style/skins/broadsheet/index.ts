import { css } from "framework";

export default () => css`
  [itemprop="orderDelivery"] {
    padding-block: var(--space-3);
    border-block: 1px solid var(--border);
    font-size: var(--type-small);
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
    font-size: var(--type-caption);
  }
  ol {
    display: grid;
    gap: var(--space-3);
    padding: 0;
    list-style: none;
  }
  [itemprop="acceptedOffer"] {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-2);
    color: var(--muted);
  }
  [itemprop="price"] {
    color: var(--text);
    font-size: var(--type-heading);
    font-weight: 500;
  }
  data {
    font-variant-numeric: tabular-nums;
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  [itemprop="orderNumber"] {
    font-family: var(--serif);
  }
  [itemprop="orderDelivery"] {
    padding-block: 0.5rem;
    border-block: 1px solid var(--text);
    font-size: 0.92rem;
  }
  address {
    font-style: normal;
    [itemprop="streetAddress"],
    [itemprop="addressCountry"] {
      display: block;
    }
    p {
      color: var(--muted);
      font-style: italic;
    }
  }
  ol {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
    border-block-end: 1px solid var(--text);
    li {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: 0.6rem;
      padding-block: 0.45rem;
      border-block-start: 1px solid var(--text);
      font-size: 0.92rem;
    }
    img {
      inline-size: 2.2rem;
      block-size: 2.2rem;
      object-fit: contain;
      border: 1px solid var(--text);
    }
    a {
      font-weight: 700;
    }
  }
  [itemprop="acceptedOffer"] {
    display: flex;
    justify-content: flex-end;
    align-items: baseline;
    gap: 0.5rem;
    font-family: var(--sans);
    font-size: 0.74rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  [itemprop="acceptedOffer"] [itemprop="price"] {
    font-family: var(--serif);
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: 0;
    text-transform: none;
  }
`;
