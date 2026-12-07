import { css } from "framework";

export default () => css`
  & {
    min-block-size: 100dvh;
    color: var(--text);
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: center;
    padding: var(--space-4);
    background: var(--overlay);
  }
  > .react-aria-Modal {
    inline-size: min(42rem, 100%);
    max-block-size: calc(100dvh - 2rem);
    overflow-y: auto;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    background: var(--surface-3);
    box-shadow: var(--shadow);
  }
  .react-aria-Dialog {
    position: relative;
    border: 0;
    border-radius: inherit;
    background: inherit;
    padding: clamp(var(--space-4), 3vw, var(--space-5));
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  & {
    background: rgb(28 26 23 / 50%);
    backdrop-filter: grayscale(1);
  }
  .react-aria-Modal {
    border: 2px solid var(--text);
    border-radius: 0;
    box-shadow: 10px 10px 0 var(--text);
  }
`;
