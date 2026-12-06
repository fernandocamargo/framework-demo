import { css } from "framework";

export default () => css`
  &.react-aria-Button {
    padding: 0.35rem 0.65rem;
    cursor: pointer;
  }
  &.react-aria-ModalOverlay {
    position: fixed;
    inset: 0;
    z-index: 110;
    display: grid;
    place-items: start center;
    padding: min(12vh, 6rem) 1rem 1rem;
  }
  > .react-aria-Modal {
    inline-size: min(36rem, 100%);
    max-block-size: calc(100dvh - 8rem);
    overflow: auto;
  }
`;
