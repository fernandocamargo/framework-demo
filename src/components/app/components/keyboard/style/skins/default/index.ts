import { css } from "framework";

/* The list of keys: a sheet laid on tracing paper, as the command palette is. */
export default () => css`
  &:is(button) {
    font-weight: 500;
  }
  &:is(button) > [data-command-label] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  &.react-aria-ModalOverlay {
    position: fixed;
    inset: 0;
    z-index: 110;
    display: grid;
    place-items: start center;
    padding: 96px 24px 24px;
    background: var(--scrim);
    -webkit-backdrop-filter: blur(3px);
    backdrop-filter: blur(3px);
    transition:
      background-color var(--sheet-in) linear,
      backdrop-filter var(--sheet-in) linear;
  }
  /* React Aria marks the first frame of an overlay. These are the values that it starts from. */
  &[data-entering] {
    background-color: transparent;
    -webkit-backdrop-filter: blur(0);
    backdrop-filter: blur(0);
  }
  > .react-aria-Modal {
    inline-size: min(36rem, 100%);
    max-block-size: calc(100dvh - 192px);
    overflow: auto;
    border: 1px solid var(--line);
    background: var(--sheet);
    box-shadow: var(--lift);
    clip-path: inset(0 -8px -8px -8px);
    transition:
      clip-path var(--sheet-in) var(--ease-arrive),
      translate var(--sheet-in) var(--ease-arrive);
  }
  &[data-entering] > .react-aria-Modal {
    clip-path: inset(0 -8px 100% -8px);
    translate: 0 -8px;
  }
  @media (width < 48rem) {
    &.react-aria-ModalOverlay {
      padding: 12px;
    }
    > .react-aria-Modal {
      max-block-size: calc(100dvh - 24px);
    }
  }
`;
