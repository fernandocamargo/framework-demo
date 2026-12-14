import { css } from "framework";

/* One entry of the ledger. Words are set in the reading face, figures in the ledger's face. */
export default () => css`
  & {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    grid-template-areas: "picture name stock rating price actions";
    align-items: center;
    position: relative;
    isolation: isolate;
    min-block-size: 60px;
    padding-block: 9px;
  }
  /* The entry's rule and its ground run from one construction line to the other. */
  &::after {
    content: "";
    position: absolute;
    inset: -1px calc(var(--gutter) * -1) 0;
    z-index: -1;
    border-block-start: 1px solid var(--pencil);
    pointer-events: none;
    transition: background-color var(--touch) linear;
  }
  &:first-child::after {
    border-block-start-color: transparent;
  }
  &:is(:hover, :focus-within)::after {
    background: var(--paper-2);
  }
  > figure,
  &:not(:has(> figure))::before {
    grid-area: picture;
    display: flex;
    align-items: center;
    justify-content: center;
    isolation: isolate;
    inline-size: 48px;
    block-size: 48px;
    margin: 0;
    padding: 2px;
    border: 1px solid var(--pencil);
    background: var(--plate);
    transition: border-color var(--touch) linear;
  }
  &:is(:hover, :focus-within) > figure {
    border-color: var(--line);
  }
  > figure > img {
    max-inline-size: 100%;
    max-block-size: 100%;
    inline-size: auto;
    block-size: auto;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
  &:not(:has(> figure))::before {
    content: "";
  }
  hgroup {
    grid-area: name;
    min-inline-size: 0;
  }
  h3 {
    overflow: hidden;
    font: 600 var(--type-text) / 20px var(--sans);
    letter-spacing: -0.01em;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  h3 a {
    text-decoration: none;
  }
  hgroup > p {
    overflow: hidden;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  [itemprop="offers"] {
    display: contents;
  }
  [itemprop="offers"] > div {
    --stock-stepper: 28px;
    grid-area: stock;
    display: grid;
    grid-template-areas: "decrease inventory increase";
    grid-template-columns: var(--stock-stepper) max-content var(--stock-stepper);
    align-items: center;
    justify-content: end;
    gap: 10px;
    min-block-size: var(--stock-stepper);
  }
  [itemprop="offers"] > div > button:first-of-type {
    grid-area: decrease;
  }
  [itemprop="offers"] > div > button:last-of-type {
    grid-area: increase;
  }
  /* The count is a figure. A low count is marked; an empty shelf is marked in red. */
  [itemprop="inventoryLevel"] {
    grid-area: inventory;
    min-inline-size: 11ch;
    padding: 2px 0;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
    text-align: end;
    white-space: nowrap;
  }
  [itemprop="offers"]:has([href="https://schema.org/LimitedAvailability"])
    [itemprop="inventoryLevel"] {
    padding-inline: 6px;
    background: var(--warn-soft);
    color: var(--warn);
    font-weight: 600;
    text-align: center;
  }
  [itemprop="offers"]:has([href="https://schema.org/OutOfStock"])
    [itemprop="inventoryLevel"] {
    padding-inline: 6px;
    background: var(--danger-soft);
    color: var(--danger);
    font-weight: 600;
    text-align: center;
  }
  /* The steppers answer intent: they are drawn in pencil until the hand is on the entry. */
  [itemprop="offers"] > div > button {
    inline-size: var(--stock-stepper);
    block-size: var(--stock-stepper);
    min-block-size: var(--stock-stepper);
    padding: 0;
    border-color: transparent;
    background: transparent;
    color: var(--dim);
    font: 400 15px / 1 var(--mono);
  }
  &:is(:hover, :focus-within) [itemprop="offers"] > div > button {
    border-color: var(--line);
    background: var(--sheet);
    color: var(--ink);
  }
  &:is(:hover, :focus-within)
    [itemprop="offers"]
    > div
    > button:is([data-hovered], :hover) {
    background: var(--ink);
    color: var(--sheet);
  }
  [itemprop="offers"] > div > button:is([data-disabled], :disabled) {
    border-style: dashed;
  }
  [itemprop="price"] {
    grid-area: price;
    min-inline-size: 9ch;
    font-size: 13px;
    font-weight: 600;
    text-align: end;
    white-space: nowrap;
  }
  [itemprop="aggregateRating"] {
    grid-area: rating;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: var(--dim);
    font-size: var(--type-caption);
    &::before {
      content: "";
      inline-size: 10px;
      block-size: 10px;
      background: currentColor;
      clip-path: polygon(
        50% 0,
        61% 35%,
        98% 35%,
        68% 57%,
        79% 91%,
        50% 70%,
        21% 91%,
        32% 57%,
        2% 35%,
        39% 35%
      );
    }
  }
  > div:not([itemprop]) {
    grid-area: actions;
    display: flex;
    justify-content: end;
    gap: 14px;
    min-inline-size: 0;
    font-size: var(--type-caption);
    font-weight: 600;
    white-space: nowrap;
  }
  > div:not([itemprop]) > a {
    text-decoration: none;
  }
  > div:not([itemprop]) > a:not([class]) {
    color: var(--dim);
  }
  &:is(:hover, :focus-within) > div:not([itemprop]) > a:not([class]) {
    color: var(--ink);
  }
  > div:not([itemprop]) > a:not([class]):hover {
    color: var(--sheet);
  }
  @media (pointer: coarse) {
    [itemprop="offers"] > div {
      --stock-stepper: 44px;
    }
    > div:not([itemprop]) > a {
      display: inline-flex;
      align-items: center;
      min-block-size: 44px;
      padding-inline: 6px;
    }
    h3 a {
      display: inline-block;
      padding-block: 12px;
      margin-block: -12px;
    }
  }
  @media (width < 48rem) {
    & {
      grid-template-areas:
        "picture name name price"
        "stock stock rating actions";
      row-gap: 8px;
      align-items: start;
      padding-block: 12px;
    }
    [itemprop="offers"] > div {
      justify-content: start;
      gap: 4px;
    }
    [itemprop="price"] {
      padding-block-start: 2px;
    }
    [itemprop="inventoryLevel"] {
      min-inline-size: 0;
      text-align: start;
    }
    [itemprop="aggregateRating"],
    [itemprop="offers"] > div,
    > div:not([itemprop]) {
      align-self: center;
    }
  }
`;
