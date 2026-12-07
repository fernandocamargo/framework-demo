import { css } from "framework";

/* Notices are laid at the lower corner of the page, over everything, and they let the hand through. */
export default () => css`
  & {
    position: fixed;
    inset-block-end: calc(var(--footer) + 16px + env(safe-area-inset-bottom));
    inset-inline-end: max(16px, env(safe-area-inset-right));
    z-index: 200;
    display: grid;
    gap: 12px;
    inline-size: min(26rem, calc(100vw - 32px));
    min-block-size: 0;
    max-block-size: max(0px, min(50dvh, calc(100dvh - 9rem)));
    margin: 0;
    padding: 0 6px 6px 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: transparent;
    pointer-events: none;
  }
  @media (width < 48rem) {
    & {
      inset-block-end: calc(56px + 16px + env(safe-area-inset-bottom));
    }
  }
`;
