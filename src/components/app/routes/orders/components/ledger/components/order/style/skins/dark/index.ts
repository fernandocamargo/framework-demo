import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns:
      7rem minmax(9rem, 1fr) minmax(10rem, 1.3fr) minmax(5rem, auto)
      minmax(7rem, auto);
    align-items: center;
    column-gap: 20px;
    min-block-size: 52px;
    padding: 6px var(--gutter);
    transition: background-color var(--touch) linear;
  }
  & + & {
    border-block-start: 1px solid var(--pencil);
  }
  &:is(:hover, :focus-within) {
    background: var(--paper-2);
  }
  > a {
    display: inline-flex;
    align-items: center;
    justify-self: start;
    min-block-size: var(--control);
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
  [itemprop="customer"] {
    font-weight: 500;
  }
  [itemprop="orderDelivery"] {
    color: var(--dim);
  }
  [itemprop="addressRegion"] {
    color: var(--ink);
    font: 600 13px / 1 var(--mono);
  }
  > span:not([itemprop]) {
    color: var(--dim);
    font-size: var(--type-caption);
    text-align: end;
    white-space: nowrap;
  }
  [itemprop="acceptedOffer"] {
    justify-self: end;
    font-size: 14px;
    font-weight: 600;
    text-align: end;
    white-space: nowrap;
  }
  @media (width < 48rem) {
    & {
      grid-template-columns: minmax(0, 1fr) auto;
      row-gap: 2px;
      padding-block: 10px;
    }
    [itemprop="orderDelivery"] {
      grid-column: 1 / -1;
      grid-row: 3;
    }
    > span:not([itemprop]) {
      text-align: start;
    }
    [itemprop="customer"] {
      text-align: end;
    }
  }
`;
