import { css } from "framework";

export default () => css`
  & {
    grid-area: map;
    position: relative;
    overflow: hidden;
    border-radius: var(--radius-s);
    background: var(--surface-2);
  }
  img {
    display: block;
    inline-size: 100%;
    block-size: auto;
  }
`;
