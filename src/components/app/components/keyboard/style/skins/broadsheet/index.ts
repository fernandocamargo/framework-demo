import { css } from "framework";

export default () => css`
  &.react-aria-Button {
    padding: 6px 12px;
    cursor: pointer;
  }
  &:is(button) kbd {
    font: 500 var(--type-button) / 1.2 var(--sans);
  }
  @media (width >= 48rem) {
    &:is(button) {
      inline-size: var(--control);
      padding: 0;
    }
    &:is(button) > [data-command-label] {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
  @media (width < 48rem) {
    &:is(button) > span:not([data-command-label]) {
      display: none;
    }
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
  &.react-aria-Button {
    border: 2px solid var(--text);
    border-radius: 0;
    background: var(--surface);
    color: var(--text);
  }
  &.react-aria-ModalOverlay {
    background: rgb(28 26 23 / 50%);
    backdrop-filter: grayscale(1);
    color-scheme: light;
  }
  > .react-aria-Modal {
    background: var(--surface);
    color: var(--text);
    border: 2px solid var(--text);
    border-radius: 0;
    box-shadow: 10px 10px 0 var(--text);
    font-family: var(--serif), serif;
  }
`;
