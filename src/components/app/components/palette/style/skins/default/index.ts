import { css } from "framework";

/* The command palette: a cell of the title block, and a sheet laid on tracing paper. */
export default () => css`
  &:is(button) {
    gap: 10px;
    block-size: 100%;
    padding-inline: 14px;
    border: 0;
    background: transparent;
    color: var(--dim);
    font-weight: 500;
    translate: none;
    &:is(:hover, [data-hovered]) {
      background: var(--paper-2);
      color: var(--ink);
    }
  }
  @media (hover: none), (width < 64rem) {
    &:is(button) {
      inline-size: 48px;
      padding: 0;
      color: var(--ink);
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
    place-items: start center;
    padding: 96px 24px 24px;
    background: var(--scrim);
    -webkit-backdrop-filter: blur(3px);
    backdrop-filter: blur(3px);
    transition:
      background-color 130ms var(--ease-arrive),
      backdrop-filter 130ms var(--ease-arrive);
  }
  /* React Aria marks the first frame of an overlay. These are the values that it starts from. */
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
    max-block-size: calc(100dvh - 192px);
    overflow: auto;
    border: 1px solid var(--line);
    background: var(--sheet);
    box-shadow: var(--lift);
    transform-origin: top center;
    opacity: 1;
    translate: 0 0;
    scale: 1;
    transition:
      opacity 150ms var(--ease-arrive) 20ms,
      translate 190ms var(--ease-arrive) 20ms,
      scale 190ms var(--ease-arrive) 20ms,
      box-shadow 190ms var(--ease-arrive) 20ms;
  }
  &[data-entering] > .react-aria-Modal {
    opacity: 0;
    translate: 0 -6px;
    scale: 0.975;
    box-shadow: 0 0 0 var(--shadow-ink);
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
