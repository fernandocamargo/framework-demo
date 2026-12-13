import { css } from "framework";

export default () => css`
  & {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: start center;
    padding: clamp(32px, 7vh, 72px) var(--space-4);
    background: rgb(28 26 23 / 52%);
    backdrop-filter: grayscale(1);
    color: var(--text);
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    view-transition-name: scrim;
    transition: background-color 140ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  &[data-entering] {
    background-color: transparent;
  }
  > .react-aria-Modal {
    inline-size: min(48rem, 100%);
    min-block-size: 10rem;
    max-block-size: calc(100dvh - clamp(64px, 14vh, 144px));
    overflow-y: auto;
    overscroll-behavior: contain;
    border: 2px solid var(--text);
    border-radius: 0;
    background: var(--surface);
    box-shadow: 10px 10px 0 var(--text);
    view-transition-name: sheet;
    transform-origin: center top;
    opacity: 1;
    translate: 0 0;
    scale: 1;
    transition:
      opacity 180ms cubic-bezier(0.16, 1, 0.3, 1) 25ms,
      translate 240ms cubic-bezier(0.16, 1, 0.3, 1) 25ms,
      scale 240ms cubic-bezier(0.16, 1, 0.3, 1) 25ms,
      box-shadow 240ms cubic-bezier(0.16, 1, 0.3, 1) 25ms;
  }
  &[data-entering] > .react-aria-Modal {
    opacity: 0;
    translate: 0 8px;
    scale: 0.972;
    box-shadow: 0 0 0 var(--text);
  }
  :root:active-view-transition &,
  :root:active-view-transition & > .react-aria-Modal {
    transition: none;
  }
  :root:active-view-transition-type(gallery-next) &,
  :root:active-view-transition-type(gallery-prev) &,
  :root:active-view-transition-type(gallery-next) & > .react-aria-Modal,
  :root:active-view-transition-type(gallery-prev) & > .react-aria-Modal {
    view-transition-name: none;
  }
  .react-aria-Dialog {
    position: relative;
    min-inline-size: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    padding: clamp(var(--space-4), 3vw, var(--space-5));
    outline: none;
  }
  @media (width < 48rem) {
    & {
      place-items: end center;
      padding: 24px 0 0;
    }
    > .react-aria-Modal {
      inline-size: 100%;
      max-block-size: calc(100dvh - 24px);
      border-inline: 0;
      border-block-end: 0;
      box-shadow: none;
    }
    &[data-entering] > .react-aria-Modal {
      opacity: 0;
      translate: 0 28px;
      scale: 1;
    }
  }
`;
