import { css } from "framework";

export default () => css`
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
  & > img,
  &:not(:has(> img))::before {
    inline-size: 100%;
    block-size: auto;
    aspect-ratio: 4 / 3;
    border: 1px solid var(--text);
    filter: grayscale(1) contrast(1.2);
    mix-blend-mode: multiply;
  }
  &:not(:has(> img))::before {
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
