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
    border: 0;
    border-radius: 0px;
    background: var(--layer);
    color: var(--text);
    box-shadow: none;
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
    margin-block-end: var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  & > header h2 {
    font-family: var(--heading);
    font-size: var(--type-panel);
    font-weight: var(--weight-panel);
    letter-spacing: var(--tracking-panel);
  }
  & > header > button {
    flex: none;
    gap: 0;
    inline-size: var(--control);
    padding: 0;
    border-radius: 0px;
    font-size: 0;
    > span[aria-hidden="true"] {
      display: inline-block;
      font-size: 20px;
      line-height: 1;
    }
  }
`;
