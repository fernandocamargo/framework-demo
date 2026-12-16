import { css } from "framework";

export default () => css`
  &,
  > :is(.dispatch, [data-orders-placeholder]) {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
    gap: var(--space-4);
    min-inline-size: 0;
  }
  & {
    --orders-tile-size: 52px;
    --orders-tile-gap: 4px;
    --orders-caption-lines: 3;
    --orders-caption-size: calc(
      var(--orders-caption-lines) * 1.5 * var(--type-caption)
    );
    --orders-region-size: calc(
      8 * var(--orders-tile-size) + 7 * var(--orders-tile-gap) +
        var(--orders-caption-size) + 20px + 2 * var(--space-3) + 2px
    );
    --orders-row-size: calc(
      var(--control) + 2 * var(--lh) + 2 * var(--space-1) + 2 * var(--space-2)
    );
  }
  > header {
    padding: var(--space-4);
    border: 1px solid var(--border);
    background: var(--plate);
  }
  > :is(section[aria-label]:not([class]), p[role="note"]) {
    display: grid;
    justify-items: start;
    gap: var(--space-2);
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface);
  }
  .dispatch > div {
    min-inline-size: 0;
  }
  .regions,
  > [data-orders-placeholder]::before {
    min-block-size: var(--orders-region-size);
    padding: var(--space-3);
    border: 1px solid var(--border);
    background: var(--surface);
  }
  .regions {
    font: 500 var(--type-caption) / 1.5 var(--mono);
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .regions > figure[class] {
    min-inline-size: 0;
    grid-template-columns: minmax(0, 1fr);
  }
  > [data-orders-placeholder]::before {
    content: "";
    background:
      repeating-linear-gradient(
        to right,
        transparent 0 calc(100% / 11 - 1px),
        var(--border) calc(100% / 11 - 1px) calc(100% / 11)
      ),
      var(--plate);
  }
  &[aria-busy="true"] > [data-orders-placeholder] > ul[aria-hidden="true"] {
    gap: 0;
    margin: 0;
    padding: 0;
    border: 1px solid var(--border);
    background: var(--surface);
    &::before {
      content: "";
      min-block-size: calc(
        1.5 * var(--type-caption) + 2 * var(--space-3) + 1px
      );
      border-block-end: 1px solid var(--border);
      background: var(--plate);
    }
    > li {
      min-block-size: var(--orders-row-size);
      border: 0;
      border-block-end: 1px solid var(--border);
    }
  }
  @media (width < 48rem) {
    & {
      --orders-tile-size: 46px;
      --orders-tile-gap: 2px;
      --orders-caption-lines: 5;
    }
  }
  @media (width >= 48rem) {
    & {
      --orders-row-size: max(52px, calc(var(--control) + 2 * var(--space-2)));
    }
  }
  @media (width >= 64rem) {
    > :is(.dispatch, [data-orders-placeholder]) {
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.25fr);
    }
  }
`;
