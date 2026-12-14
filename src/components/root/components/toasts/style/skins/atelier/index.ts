import { css } from "framework";

export default () => css`
  & {
    position: fixed;
    inset-block-end: calc(var(--footer) + 10px);
    inset-inline-end: max(10px, env(safe-area-inset-right));
    z-index: 200;
    display: grid;
    gap: var(--space-2);
    inline-size: min(24rem, calc(100vw - 20px));
    max-block-size: min(50dvh, 26rem);
    padding: var(--space-3);
    overflow: auto;
    background: transparent;
    pointer-events: none;
  }
  @media (width < 64rem) {
    & {
      inset-block-end: calc(70px + env(safe-area-inset-bottom));
    }
  }
`;
