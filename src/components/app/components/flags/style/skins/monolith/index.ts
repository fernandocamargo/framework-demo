import { css } from "framework";

export default () => css`
  &.react-aria-ModalOverlay {
    padding: clamp(32px, 7vh, 72px) var(--space-4);
    background: var(--overlay);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    transition: opacity var(--door-in) var(--ease-arrive);
  }
  &[data-entering] {
    background: var(--overlay);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    opacity: 0;
  }
  > .react-aria-Modal {
    border: 1px solid var(--layer-border);
    border-radius: 0px;
    background: var(--layer);
    box-shadow: none;
    translate: none;
    scale: none;
    clip-path: inset(0 0 0 0);
    opacity: 1;
    transition:
      clip-path var(--motion-enter),
      opacity var(--motion-enter);
  }
  &[data-entering] > .react-aria-Modal {
    clip-path: inset(0 0 100% 0);
    opacity: 0;
    translate: none;
    scale: none;
    box-shadow: none;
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
