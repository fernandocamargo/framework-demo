import { css } from "framework";

export default () => css`
  & {
    position: fixed;
    inset-block-end: max(1rem, env(safe-area-inset-bottom));
    inset-inline-end: max(1rem, env(safe-area-inset-right));
    z-index: 200;
    display: grid;
    gap: var(--space-3);
    inline-size: min(26rem, calc(100vw - 2rem));
    min-block-size: 0;
    max-block-size: max(0px, min(50dvh, calc(100dvh - 9rem)));
    margin: 0;
    padding: var(--space-2) var(--space-3) var(--space-3) var(--space-2);
    overflow-y: auto;
    overscroll-behavior: contain;
    background: transparent;
    pointer-events: none;
  }
  @media (width < 48rem) {
    & {
      inset-block-end: calc(
        56px + var(--space-4) + env(safe-area-inset-bottom)
      );
    }
  }
  & {
    background: transparent;
  }
`;
