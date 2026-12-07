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
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  & {
    border-radius: 0;
    border-color: var(--text);
  }
  img {
    filter: grayscale(1) contrast(1.15);
    mix-blend-mode: multiply;
  }
`;
