import { css } from "framework";

export default () => css`
  & {
    position: fixed;
    inset-block-end: max(1rem, env(safe-area-inset-bottom));
    inset-inline-end: max(1rem, env(safe-area-inset-right));
    z-index: 200;
    display: grid;
    gap: 0.75rem;
    inline-size: min(26rem, calc(100vw - 2rem));
    min-block-size: 0;
    max-block-size: max(0px, min(50dvh, calc(100dvh - 9rem)));
    margin: 0;
    padding: 0.5rem 0.75rem 0.75rem 0.5rem;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: transparent;
    color-scheme: light;
    pointer-events: none;
  }
`;
