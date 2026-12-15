import { css } from "framework";

/* One order: where it goes, what is in it, and the one large figure: its total. */
export default () => css`
  [itemprop="orderDelivery"] {
    padding: 14px 24px;
    border-block-end: 1px solid var(--line);
  }
  address {
    font-style: normal;
  }
  [itemprop="addressCountry"] {
    display: block;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
  }
  ol {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  > [itemprop="acceptedOffer"] {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 18px 24px 22px;
    border-block-start: 1px solid var(--line);
    color: var(--dim);
  }
  [itemprop="price"] {
    color: var(--ink);
    font-size: 32px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: -0.04em;
  }
  &[aria-busy="true"]
    > :is([data-slot="delivery"], [data-slot="total"])
    > [data-placeholder-bar] {
    display: block;
    inline-size: 40%;
    block-size: 1lh;
    background: var(--interim-gradient) !important;
    background-size: 260% 100% !important;
    background-position: 100% 0;
    box-shadow: var(--interim-shadow);
    border-radius: var(--interim-radius);
    animation: framework-interim-breathe 2200ms cubic-bezier(0.25, 0.1, 0.25, 1)
      infinite;
  }
  &[aria-busy="true"] > [data-slot="delivery"] {
    display: grid;
    justify-items: start;
    gap: 6px;
    padding: 14px 24px;
    border-block-end: 1px solid var(--line);
    > span:last-child {
      font-size: var(--type-caption);
      line-height: 16px;
    }
  }
  &[aria-busy="true"] > ol > li {
    block-size: 64px;
    margin: 0;
    border-block-end: 1px solid var(--pencil);
  }
  &[aria-busy="true"] > [data-slot="total"] {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 18px 24px 22px;
    border-block-start: 1px solid var(--line);
    > span:last-child {
      font-size: 32px;
      line-height: 1;
    }
  }
  @media (width < 48rem) {
    &[aria-busy="true"] > :is([data-slot="delivery"], [data-slot="total"]) {
      padding-inline: 16px;
    }
    &[aria-busy="true"] > [data-slot="total"] > span:last-child {
      font-size: 26px;
    }
    [itemprop="orderDelivery"],
    > [itemprop="acceptedOffer"] {
      padding-inline: 16px;
    }
    [itemprop="price"] {
      font-size: 26px;
    }
  }
`;
