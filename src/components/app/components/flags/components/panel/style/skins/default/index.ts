import { css } from "framework";

export default () => css`
  & {
    box-sizing: border-box;
    max-block-size: calc(
      100dvh - clamp(32px, 7vh, 72px) - var(--footer) - 48px
    );
    overflow-y: auto;
    overscroll-behavior: contain;
    color: var(--text);
  }
  @media (width < 48rem) {
    & {
      max-block-size: calc(
        100dvh - var(--header) - 88px - env(safe-area-inset-bottom)
      );
    }
  }
`;
