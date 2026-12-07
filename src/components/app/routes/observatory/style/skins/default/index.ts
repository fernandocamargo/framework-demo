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

  &[aria-busy="true"] > ul[aria-hidden="true"] {
    margin-inline: calc(var(--gutter) * -1);
  }
  &:not([itemscope]) {
    align-content: start;
  }
  &[aria-busy="true"] > section > figure {
    aspect-ratio: 2;
    margin-block: 12px 32px;
    border: 1px solid var(--line);
  }
  &[aria-busy="true"] > section > h3 {
    margin-block-start: 32px;
  }
`;
