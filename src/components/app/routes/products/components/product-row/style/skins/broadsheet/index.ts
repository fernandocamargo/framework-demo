import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  & > figure,
  &:not(:has(> figure))::before {
    grid-area: picture;
    margin: 0;
  }
  &:not(:has(> figure))::before {
    content: "";
  }
  hgroup {
    grid-area: name;
    min-inline-size: 0;
  }
  [itemprop="offers"] > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-1);
  }
  > div:not([itemprop]) {
    grid-column: 2 / -1;
    display: flex;
    gap: var(--space-4);
  }
  > div:not([itemprop]):empty {
    display: none;
  }
  & > hgroup a:focus-visible,
  & > div:not([itemprop]) > a:not([class]):focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  button {
    min-inline-size: 1.5rem;
    min-block-size: 1.5rem;
    padding: var(--space-1);
    border: 1px solid currentColor;
    border-radius: var(--radius-s);
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  button:disabled {
    opacity: 1;
    cursor: default;
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  [itemprop="offers"] {
    display: contents;
  }
  [itemprop="aggregateRating"] {
    grid-area: rating;
  }
  [itemprop="price"] {
    grid-area: price;
    justify-self: end;
    font-weight: 700;
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  & {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      "picture picture"
      "name name"
      "stock price"
      "rating commands";
    align-content: start;
    gap: 0.5rem 0.75rem;
    padding: 1rem;
    border-inline-end: 1px solid var(--text);
    border-block-end: 1px solid var(--text);
  }
  &:hover {
    background: var(--surface);
    transition:
      background 120ms var(--ease),
      color 120ms var(--ease);
  }
  & > figure,
  &:not(:has(> figure))::before {
    display: flex;
    align-items: center;
    justify-content: center;
    isolation: isolate;
    inline-size: 100%;
    block-size: auto;
    aspect-ratio: 4 / 3;
    padding: 8px;
    border: 1px solid var(--text);
    background: var(--plate);
    overflow: hidden;
  }
  & > figure > img {
    max-inline-size: 100%;
    max-block-size: 100%;
    inline-size: auto;
    block-size: auto;
    object-fit: contain;
    filter: grayscale(1) contrast(1.18);
    mix-blend-mode: multiply;
  }
  &:not(:has(> figure))::before {
    background: var(--placeholder);
  }
  hgroup {
    h3 {
      font-size: 1.3rem;
      font-weight: 700;
      letter-spacing: -0.01em;
      line-height: 1.15;
    }
    a {
      color: var(--text);
      text-decoration: none;
      &:hover {
        text-decoration: underline;
      }
    }
    p {
      margin-block-start: 0.25rem;
      color: var(--muted);
      font-family: var(--sans);
      font-size: 0.66rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
  }
  [itemprop="additionalProperty"] {
    display: inline-block;
    margin-inline-start: 0.4rem;
    padding: 0.05rem 0.35rem;
    background: var(--accent);
    color: var(--on-accent);
    font-family: var(--sans);
    font-size: 0.6rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    vertical-align: 0.25em;
    rotate: -3deg;
  }
  [itemprop="offers"] {
    > div {
      grid-area: stock;
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }
  }
  [itemprop="inventoryLevel"] {
    font-size: 0.9rem;
    font-style: italic;
  }
  [itemprop="offers"]:has(
      [itemprop="availability"][href="https://schema.org/LimitedAvailability"]
    )
    [itemprop="inventoryLevel"] {
    color: var(--warn);
  }
  [itemprop="offers"]:has(
      [itemprop="availability"][href="https://schema.org/OutOfStock"]
    )
    [itemprop="inventoryLevel"] {
    color: var(--accent);
    font-style: normal;
    font-weight: 700;
    text-decoration: line-through;
  }
  .react-aria-Group {
    display: inline-flex;
    gap: 0.15rem;
    .react-aria-Button {
      inline-size: 1.5rem;
      min-block-size: 1.5rem;
      padding: 0;
      font-size: 0.9rem;
    }
    &[aria-busy="true"] .react-aria-Button {
      border-color: var(--accent);
      color: var(--accent);
    }
  }
  [itemprop="price"] {
    font-size: 1.55rem;
    letter-spacing: -0.02em;
  }
  [itemprop="aggregateRating"] {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    font-family: var(--sans);
    font-size: 0.78rem;
  }
  menu {
    grid-area: commands;
    justify-self: end;
    display: flex;
    gap: 0.25rem;
    > li:empty {
      display: none;
    }
    a {
      inline-size: 2rem;
      min-block-size: 2rem;
      padding: 0;
      border-color: transparent;
      box-shadow: none;
    }
    [itemprop="name"] {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
`;
