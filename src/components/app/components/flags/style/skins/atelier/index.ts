import { css } from "framework";

export default () => css`
  &.react-aria-ModalOverlay {
    transition: opacity var(--door-in) var(--ease-arrive);
    @starting-style {
      opacity: 0;
    }
  }
  > .react-aria-Modal {
    scale: none;
    box-shadow: var(--lift);
    clip-path: inset(0);
    transition:
      clip-path var(--sheet-in) var(--ease-arrive),
      translate var(--sheet-in) var(--ease-arrive),
      opacity var(--sheet-in) var(--ease-arrive);
    @starting-style {
      clip-path: inset(0 0 12% 0);
      translate: 0 10px;
      opacity: 0;
    }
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
    @starting-style {
      translate: 0 10px;
      opacity: 0;
    }
  }
`;
