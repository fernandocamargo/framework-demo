import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-4);
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }
  & > header {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: var(--space-4);
    padding-block-end: 0.75rem;
    padding-inline-end: 4.5rem;
    border-block-end: 3px double var(--text);
  }
  header > button {
    position: absolute;
    inset-block-start: 1rem;
    inset-inline-end: 1rem;
  }
  hgroup {
    display: flex;
    flex-direction: column-reverse;
    gap: 0.3rem;
    .react-aria-Heading {
      font-size: 2.1rem;
      font-weight: 700;
      line-height: 1.12;
      letter-spacing: -0.02em;
    }
    p {
      color: var(--accent);
      font-family: var(--sans);
      font-size: 0.7rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
  }
  .react-aria-Group {
    display: grid;
    gap: 0.75rem;
  }
  .react-aria-Group > figure {
    display: grid;
    margin: 0;
    border: 1px solid var(--text);
    background: var(--plate);
  }
  .react-aria-Group > figure > div {
    display: flex;
    align-items: center;
    justify-content: center;
    isolation: isolate;
    inline-size: 100%;
    block-size: 17rem;
    padding: 0.75rem;
    background: var(--plate);
    overflow: hidden;
  }
  :root:active-view-transition-type(gallery-next)
    &
    .react-aria-Group
    > figure
    > div,
  :root:active-view-transition-type(gallery-prev)
    &
    .react-aria-Group
    > figure
    > div {
    view-transition-name: specimen-picture;
  }
  .react-aria-Group > figure > div > img {
    max-inline-size: 100%;
    max-block-size: 100%;
    inline-size: auto;
    block-size: auto;
    object-fit: contain;
    filter: grayscale(1) contrast(1.18);
    mix-blend-mode: multiply;
  }
  .react-aria-Group > figure > figcaption {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    border-block-start: 1px solid var(--text);
    background: var(--surface);
  }
  .react-aria-Group > figure > figcaption > output {
    text-align: center;
    color: var(--muted);
    font-family: var(--mono);
    font-size: 0.8rem;
  }
  .react-aria-Group > figure > figcaption > button {
    min-inline-size: 44px;
    min-block-size: 40px;
    border: 0;
    &:first-child {
      border-inline-end: 1px solid var(--text);
    }
    &:last-child {
      border-inline-start: 1px solid var(--text);
    }
  }
  .react-aria-Group > ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .react-aria-Group > ul > li > button {
    display: flex;
    align-items: center;
    justify-content: center;
    isolation: isolate;
    inline-size: 3.5rem;
    block-size: 3.5rem;
    min-block-size: 3.5rem;
    padding: 4px;
    border: 1px solid var(--text);
    background: var(--plate);
    &[aria-pressed="true"],
    &[aria-pressed="true"]:is(:hover, [data-hovered]) {
      border-color: var(--accent);
      box-shadow: inset 0 0 0 1px var(--accent);
      background: var(--plate);
    }
    &:is(:hover, [data-hovered]) {
      background: var(--plate);
    }
  }
  .react-aria-Group > ul > li > button > img {
    max-inline-size: 100%;
    max-block-size: 100%;
    inline-size: auto;
    block-size: auto;
    object-fit: contain;
    filter: grayscale(1) contrast(1.18);
    mix-blend-mode: multiply;
  }
  [itemprop="offers"] {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    padding-block: 0.5rem;
    border-block: 1px solid var(--text);
  }
  [itemprop="price"] {
    font-size: 1.9rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }
  [itemprop="inventoryLevel"] {
    padding: var(--space-1) var(--space-2);
    background: var(--surface-2);
    color: var(--muted);
    font-size: var(--type-small);
    font-style: italic;
  }
  [itemprop="offers"]:has(
      [itemprop="availability"][href="https://schema.org/LimitedAvailability"]
    )
    [itemprop="inventoryLevel"] {
    background: var(--warn-soft);
    color: var(--warn);
  }
  [itemprop="offers"]:has(
      [itemprop="availability"][href="https://schema.org/OutOfStock"]
    )
    [itemprop="inventoryLevel"] {
    background: var(--danger-soft);
    color: var(--accent);
    font-weight: 700;
  }
  [itemprop="description"] {
    font-size: 1.05rem;
    line-height: 1.6;
    &::first-letter {
      float: left;
      padding: 0.06em 0.1em 0 0;
      color: var(--accent);
      font-size: 3.4em;
      font-weight: 700;
      line-height: 0.8;
    }
  }
`;
