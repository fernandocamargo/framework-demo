import { css } from "framework";

export default () => css`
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
