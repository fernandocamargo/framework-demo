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
    transition:
      background-color 130ms var(--ease-arrive, ease-out),
      backdrop-filter 130ms var(--ease-arrive, ease-out);
  }
  &[data-entering] {
    background-color: transparent;
    -webkit-backdrop-filter: blur(0);
    backdrop-filter: blur(0);
  }
  &[data-loading] > .react-aria-Modal {
    min-block-size: min(18rem, calc(100dvh - 2rem));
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
    transform-origin: top center;
    opacity: 1;
    translate: 0 0;
    scale: 1;
    transition:
      opacity 150ms var(--ease-arrive, ease-out) 20ms,
      translate 190ms var(--ease-arrive, ease-out) 20ms,
      scale 190ms var(--ease-arrive, ease-out) 20ms,
      box-shadow 190ms var(--ease-arrive, ease-out) 20ms;
  }
  &[data-entering] > .react-aria-Modal {
    opacity: 0;
    translate: 0 -6px;
    scale: 0.975;
    box-shadow: 0 0 0 var(--shadow-ink, transparent);
  }
  h2 {
    margin: 0;
  }
`;
