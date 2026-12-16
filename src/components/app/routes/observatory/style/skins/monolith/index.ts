import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
    min-inline-size: 0;
  }
  > h2 {
    padding: var(--space-4);
    border: 1px solid var(--border);
    background: var(--plate);
  }
  &[aria-busy="true"] > p {
    color: var(--subtle);
    font: 500 var(--type-caption) / 1.5 var(--mono);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  [data-observatory-placeholder] {
    display: grid;
    grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
    gap: var(--space-4);
  }
  :is(
    [data-map-placeholder],
    [data-atlas-placeholder],
    [data-feed-placeholder]
  ) {
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--plate);
  }
  [data-map-placeholder] {
    grid-column: 1 / -1;
    aspect-ratio: 16 / 10;
  }
  [data-atlas-placeholder] {
    aspect-ratio: 2 / 1;
  }
  [data-feed-placeholder] {
    display: grid;
    align-content: start;
    gap: 10px;
  }
  &[aria-busy="true"]
    > [data-observatory-placeholder]
    > [data-feed-placeholder]
    > span {
    display: block;
    block-size: 28px;
    border-block-end: 1px solid var(--border);
    background: var(--surface);
  }
  @media (width <= 48rem) {
    [data-observatory-placeholder] {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
