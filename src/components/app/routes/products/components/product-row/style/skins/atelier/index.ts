import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: 44px minmax(
        0,
        1fr
      ) max-content max-content max-content;
    grid-template-areas: "image title stock rating price" "image title stock rating actions";
    align-items: center;
    gap: 2px var(--space-3);
    min-inline-size: 0;
    padding: var(--space-3);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
    position: relative;
    animation: none;
    clip-path: inset(0);
    transition: clip-path var(--sheet-in) var(--ease-arrive)
      calc(var(--stagger, 0) * var(--stagger-step));
    @starting-style {
      clip-path: inset(0 0 12% 0);
    }
    &::before {
      content: "";
      position: absolute;
      inset: 0 auto 0 0;
      inline-size: 2px;
      background: var(--accent);
      scale: 1 0;
      transform-origin: top;
      pointer-events: none;
      transition: scale var(--index-out) var(--ease-leave);
    }
    &:is(:hover, :focus-within)::before {
      scale: 1 1;
      transition: scale var(--index-in) var(--ease-arrive);
    }
  }
  &:is(:hover, :focus-within) {
    border-color: var(--border-strong);
  }
  > figure,
  &:not(:has(> figure))::after {
    grid-area: image;
    display: grid;
    place-items: center;
    inline-size: 44px;
    block-size: 44px;
    overflow: hidden;
    border-radius: var(--radius);
    background: var(--plate);
  }
  &:not(:has(> figure))::after {
    content: "";
  }
  > figure > img {
    inline-size: 100%;
    block-size: 100%;
    object-fit: contain;
    mix-blend-mode: var(--image-blend);
  }
  hgroup {
    grid-area: title;
    min-inline-size: 0;
  }
  h3 {
    font: 400 19px / 22px var(--heading);
  }
  h3 a {
    color: var(--text);
    text-decoration: none;
    &:hover {
      color: var(--link);
      text-decoration: underline;
    }
  }
  hgroup > p {
    margin-block-start: 2px;
    color: var(--subtle);
    font-size: var(--type-caption);
    overflow-wrap: anywhere;
  }
  [itemprop="offers"] {
    display: contents;
  }
  [itemprop="offers"] > div {
    grid-area: stock;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-1);
  }
  [itemprop="inventoryLevel"] {
    padding: 2px 8px;
    border-radius: var(--radius-xs);
    background: var(--ok-soft);
    color: var(--ok);
    font-size: var(--type-caption);
    font-weight: 600;
  }
  [itemprop="offers"]:has([href="https://schema.org/LimitedAvailability"])
    [itemprop="inventoryLevel"] {
    background: var(--warn-soft);
    color: var(--warn);
  }
  [itemprop="offers"]:has([href="https://schema.org/OutOfStock"])
    [itemprop="inventoryLevel"] {
    background: var(--danger-soft);
    color: var(--danger);
  }
  [itemprop="offers"] button {
    inline-size: var(--control);
    padding: 0;
  }
  [itemprop="price"] {
    grid-area: price;
    justify-self: end;
    font: 500 13px / var(--lh) var(--mono);
  }
  [itemprop="aggregateRating"] {
    grid-area: rating;
    color: var(--subtle);
    font-size: var(--type-small);
    &::before {
      content: "★";
      margin-inline-end: 4px;
      color: var(--warn);
    }
  }
  > div:not([itemprop]) {
    grid-area: actions;
    display: flex;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--space-2);
    font-size: var(--type-caption);
  }
  @media (width < 44rem) {
    & {
      grid-template-columns: 44px minmax(0, 1fr) auto;
      grid-template-areas: "image title price" ". rating actions" "stock stock stock";
      grid-template-rows: auto minmax(var(--control), auto) auto;
      row-gap: var(--space-2);
    }
    hgroup {
      min-block-size: calc(44px + var(--lh) + 2px);
    }
    [itemprop="offers"] > div {
      display: grid;
      grid-template-columns: var(--control) max-content var(--control);
      min-block-size: var(--control);
    }
    [itemprop="inventoryLevel"] {
      grid-area: 1 / 2;
    }
  }
`;
