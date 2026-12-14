import { css } from "framework";

export default () => css`
  &:is(button) {
    justify-content: space-between;
    min-inline-size: 0;
    border-color: var(--border);
    background: var(--bg);
    color: var(--subtle);
    &:is(:hover, [data-hovered]) {
      background: var(--surface-2);
      color: var(--text);
    }
  }
  @media (hover: none), (width < 64rem) {
    &:is(button) {
      flex: none;
      justify-content: center;
      inline-size: 48px;
      padding: 0;
      color: var(--text);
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
      inline-size: 18px;
      block-size: 18px;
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
    padding: var(--space-4);
    background: var(--overlay);
    backdrop-filter: var(--scrim-filter);
    transition: opacity var(--door-in) var(--ease);
    place-items: start center;
    padding-block-start: clamp(16px, 16dvh, 160px);
  }
  &[data-entering] {
    opacity: 0;
  }
  > .react-aria-Modal {
    inline-size: min(36rem, 100%);
    overflow: auto;
    border: 1px solid var(--layer-border);
    transition: translate var(--door-in) var(--ease);
    max-block-size: calc(100dvh - clamp(16px, 16dvh, 160px) - 16px);
    border-radius: var(--radius-l);
    background: var(--layer);
    box-shadow: var(--shadow);
  }
  &[data-entering] > .react-aria-Modal {
    translate: 0 -6px;
  }
  @media (width < 48rem) {
    &.react-aria-ModalOverlay {
      padding: 12px;
    }
    > .react-aria-Modal {
      max-block-size: calc(100dvh - 24px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    &.react-aria-ModalOverlay,
    > .react-aria-Modal {
      transition: none;
    }
  }
`;
