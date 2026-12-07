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
`;
