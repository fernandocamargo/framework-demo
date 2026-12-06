import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  img {
    border-radius: 0;
    filter: grayscale(1) contrast(1.2);
    mix-blend-mode: multiply;
  }
`;
