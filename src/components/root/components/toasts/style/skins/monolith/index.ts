import { css } from "framework";

export default () => css`
  & {
    position: fixed;
    inset-block-end: calc(var(--footer) + 24px + env(safe-area-inset-bottom));
    inset-inline-end: max(12px, env(safe-area-inset-right));
    z-index: 200;
    display: grid;
    gap: var(--space-2);
    inline-size: min(24rem, calc(100vw - 24px));
    min-block-size: 0;
    max-block-size: max(0px, min(50dvh, calc(100dvh - 9rem)));
    margin: 0;
    padding: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    border-radius: 0px;
    background: transparent;
    box-shadow: none;
    pointer-events: none;
  }
  @media (width < 64rem) {
    & {
      inset-block-end: calc(var(--tools-bottom) + var(--space-1));
    }
  }
`;
