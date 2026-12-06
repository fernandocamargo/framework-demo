import { css } from "framework";

export default () => css`
  &:where(:not(footer *)) {
    color: var(--accent);
    --accent: #7cdbca;
  }
`;
