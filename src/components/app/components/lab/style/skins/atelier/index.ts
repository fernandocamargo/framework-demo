import { css } from "framework";

export default () => css`
  &[data-loading] {
    inset-block-end: calc(var(--footer) + 32px + env(safe-area-inset-bottom));
  }
`;
