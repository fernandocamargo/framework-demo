import { css } from "framework";

export default () => css`
  &:where(:not(footer *)):focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
  }
`;
