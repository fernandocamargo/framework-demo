import { css } from "framework";

export default () => css`
  &:where(:not(footer *)):focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
`;
