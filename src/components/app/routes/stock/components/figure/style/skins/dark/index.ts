import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: 6px;
    min-inline-size: 0;
    padding: 14px var(--gutter) 18px;
  }
  & + & {
    border-inline-start: 1px solid var(--line);
  }
  dt {
    color: var(--dim);
    font: 500 var(--type-caption) / 16px var(--sans);
  }
  dd {
    margin: 0;
    color: var(--figure-color, var(--ink));
    font-size: clamp(18px, 1.6vw, 24px);
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.04em;
    white-space: nowrap;
  }
  dd > data {
    font-size: 1em;
    letter-spacing: inherit;
  }
  /* Red and amber are reserved: an empty shelf, a low count. A zero is plain. */
  &:nth-child(4) {
    --figure-color: var(--danger);
  }
  &:nth-child(5) {
    --figure-color: var(--warn);
  }
  &:has(data[value="0"]) {
    --figure-color: var(--ink);
  }
  @media (width < 64rem) {
    & {
      padding-block: 12px 14px;
      border-block-start: 1px solid var(--pencil);
    }
    &:nth-child(-n + 2) {
      border-block-start: 0;
    }
    &:nth-child(odd) {
      border-inline-start: 0;
    }
    &:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
    dd {
      font-size: 18px;
    }
  }
`;
