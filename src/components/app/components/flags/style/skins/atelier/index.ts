import { css } from "framework";

export default () => css`
  &.react-aria-ModalOverlay {
    transition: opacity var(--door-in) var(--ease-arrive);
  }
  > .react-aria-Modal {
    scale: none;
    box-shadow: var(--lift);
    clip-path: inset(0);
    transition:
      clip-path var(--sheet-in) var(--ease-arrive),
      translate var(--sheet-in) var(--ease-arrive),
      opacity var(--sheet-in) var(--ease-arrive);
  }
  &[data-entering] {
    background: var(--overlay);
    backdrop-filter: var(--scrim-filter);
  }
  &[data-entering] > .react-aria-Modal {
    translate: none;
    opacity: 1;
    scale: none;
    box-shadow: var(--lift);
  }
`;
