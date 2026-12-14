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
  &.react-aria-ModalOverlay {
    place-items: start center;
    padding-block-start: clamp(16px, 16dvh, 160px);
  }
  > .react-aria-Modal {
    max-block-size: calc(100dvh - clamp(16px, 16dvh, 160px) - 16px);
    border-color: var(--layer-border);
    border-radius: var(--radius-l);
    background: var(--layer);
    box-shadow: var(--shadow);
  }
  @media (width < 64rem) {
    &:is(button) {
      flex: none;
      justify-content: center;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    &.react-aria-ModalOverlay,
    > .react-aria-Modal {
      transition: none;
    }
  }
`;
