import { css } from "framework";

export default () => css`
  & {
    box-sizing: border-box;
    max-block-size: calc(
      100dvh - clamp(32px, 7vh, 72px) - var(--footer) - 48px
    );
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: var(--space-4);
    border-radius: var(--radius-l);
    background: var(--surface);
    color: var(--text);
    box-shadow: var(--shadow);
  }
  @media (width < 48rem) {
    & {
      max-block-size: calc(
        100dvh - var(--header) - 88px - env(safe-area-inset-bottom)
      );
    }
  }
  & > header {
    align-items: center;
    padding-block-end: var(--space-3);
    border-block-end: 1px solid var(--border);
  }
  & > header > button {
    inline-size: var(--control);
    padding: 0;
    font-size: 0;
    > span[aria-hidden="true"] {
      font-size: 20px;
    }
  }
`;
