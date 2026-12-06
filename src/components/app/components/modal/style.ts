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
    padding: 1rem;
    background: rgb(0 0 0 / 45%);
  }
  > .react-aria-Modal {
    inline-size: min(42rem, 100%);
    max-block-size: calc(100dvh - 2rem);
    overflow-y: auto;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    box-shadow: 0 1.5rem 5rem rgb(0 0 0 / 25%);
  }
  .react-aria-Dialog {
    position: relative;
    padding: clamp(1rem, 3vw, 1.75rem);
  }
`;
