import { css } from "framework";

export default () => css`
  &.react-aria-Button {
    padding: 6px 12px;
    cursor: pointer;
  }
  @media (hover: none), (width < 64rem) {
    &:is(button) {
      inline-size: 44px;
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
    &:is(button)::before {
      content: "";
      inline-size: 20px;
      block-size: 20px;
      background: currentColor;
      mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2'%3E%3Ccircle cx='10' cy='10' r='7'/%3E%3Cpath d='m15 15 6 6'/%3E%3C/svg%3E")
        center / contain no-repeat;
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
