import { css } from "framework";

export default () => css`
  &.react-aria-Button {
    padding: var(--space-2) 14px;
    cursor: pointer;
  }
  &.react-aria-ModalOverlay {
    position: fixed;
    inset: 0;
    z-index: 110;
    display: grid;
    place-items: start center;
    padding: min(8vh, 4rem) 1rem 1rem;
    background: var(--overlay);
    backdrop-filter: var(--scrim-filter, none);
    -webkit-backdrop-filter: var(--scrim-filter, none);
  }
  > .react-aria-Modal {
    inline-size: min(36rem, 100%);
    max-block-size: calc(100dvh - 8rem);
    overflow: auto;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    background: var(--sheet, var(--surface-3));
    color: var(--text);
    box-shadow: var(--lift, none);
    padding: 0;
  }
  h2 {
    margin: 0;
  }
`;
