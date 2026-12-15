import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0;
  }
  > h2 {
    margin-block-end: 32px;
    font-size: var(--type-page);
    line-height: 1;
    letter-spacing: -0.045em;
  }
  &[aria-busy="true"] > p {
    margin-block: -20px 32px;
    color: var(--dim);
    font: 400 var(--type-caption) / 16px var(--mono);
  }
  &[aria-busy="true"] > ul[aria-hidden="true"] {
    margin-inline: calc(var(--gutter) * -1);
  }
  &:not([itemscope]) {
    align-content: start;
  }
  [data-observatory-placeholder] {
    display: grid;
    grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
    gap: var(--space-4);
  }
  [data-map-placeholder],
  [data-atlas-placeholder],
  [data-feed-placeholder] {
    border: 1px solid var(--border);
    background: var(--surface);
    padding: var(--space-4);
  }
  [data-map-placeholder] {
    grid-column: 1 / -1;
    aspect-ratio: 16 / 10;
  }
  [data-atlas-placeholder] {
    aspect-ratio: 2 / 1;
  }
  [data-map-placeholder],
  [data-atlas-placeholder] {
    background: var(--interim-gradient);
    background-size: 260% 100%;
    background-position: 100% 0;
    box-shadow: var(--interim-shadow);
    animation: framework-interim-breathe 2200ms cubic-bezier(0.25, 0.1, 0.25, 1)
      infinite;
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
    background: var(--interim-gradient);
    background-size: 260% 100%;
    background-position: 100% 0;
    box-shadow: var(--interim-shadow);
    border-radius: var(--interim-radius);
    animation: framework-interim-breathe 2200ms cubic-bezier(0.25, 0.1, 0.25, 1)
      infinite;
  }

  @media (max-width: 48rem) {
    [data-observatory-placeholder] {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
