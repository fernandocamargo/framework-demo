import { css } from "framework";

export default () => css`
  & {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: center;
    padding: var(--space-3);
    background: var(--overlay);
    backdrop-filter: var(--scrim-filter);
    view-transition-name: scrim;
    transition: opacity var(--door-in) var(--ease);
  }
  &[data-entering] {
    opacity: 0;
  }
  > .react-aria-Modal {
    inline-size: min(48rem, 100%);
    max-block-size: calc(100dvh - 24px);
    overflow: auto;
    overscroll-behavior: contain;
    border: 1px solid var(--layer-border);
    border-radius: var(--radius-l);
    background: var(--layer);
    box-shadow: var(--shadow);
    view-transition-name: sheet;
    transition: translate var(--door-in) var(--ease);
  }
  &[data-entering] > .react-aria-Modal {
    translate: 0 6px;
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
    min-inline-size: 0;
    border: 0;
    background: transparent;
    box-shadow: none;
    outline-offset: -2px;
  }
  .react-aria-Dialog header {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  .react-aria-Dialog header > button {
    flex: none;
    inline-size: var(--control);
    padding: 0;
    font-size: 0;
    > span[aria-hidden="true"] {
      font-size: 20px;
    }
  }
  .react-aria-Dialog footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--space-2);
    padding: var(--space-4);
    border-block-start: 1px solid var(--border);
  }
  .react-aria-Dialog > :is(section:not([class]), [role="alert"]) {
    margin: var(--space-4);
  }
  .react-aria-Dialog > article[aria-busy="true"]:not([class]) {
    min-block-size: min(30rem, 75dvh);
    > ul {
      padding: var(--space-4);
    }
  }
`;
