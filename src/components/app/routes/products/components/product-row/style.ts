import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  & > img,
  &:not(:has(> img))::before {
    grid-area: picture;
    object-fit: cover;
  }
  &:not(:has(> img))::before {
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
    gap: 0.25rem;
  }
  .actions {
    grid-column: 2 / -1;
    display: flex;
    gap: 1rem;
  }
  .actions:empty {
    display: none;
  }
  & > hgroup a:focus-visible,
  & > .actions > a:not([class]):focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  button {
    min-inline-size: 1.5rem;
    min-block-size: 1.5rem;
    padding: 0.1rem;
    border: 1px solid currentColor;
    border-radius: var(--radius-s);
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.5;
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
`;
