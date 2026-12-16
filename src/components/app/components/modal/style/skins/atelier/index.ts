import { css } from "framework";

export default () => css`
  & {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: start center;
    padding: clamp(32px, 7vh, 72px) var(--space-4);
    background: var(--overlay);
    backdrop-filter: var(--scrim-filter);
    view-transition-name: atelier-scrim;
    transition: opacity var(--door-in) var(--ease-arrive);
    @starting-style {
      opacity: 0;
    }
  }
  > .react-aria-Modal {
    inline-size: min(48rem, 100%);
    min-block-size: 10rem;
    max-block-size: calc(
      100dvh - clamp(32px, 7vh, 72px) - var(--footer) - 36px
    );
    display: grid;
    grid-template-rows: minmax(0, 1fr);
    overflow: hidden;
    border: 1px solid var(--layer-border);
    border-radius: var(--radius-l);
    background: var(--layer);
    box-shadow: var(--shadow);
    view-transition-name: atelier-sheet;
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
    min-block-size: 0;
    max-block-size: 100%;
    overflow-y: auto;
    overscroll-behavior: contain;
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
  .react-aria-Dialog header :where(h1, h2) {
    font-size: var(--type-title);
  }
  .react-aria-Dialog header > button {
    flex: none;
    gap: 0;
    inline-size: var(--control);
    padding: 0;
    font-size: 0;
    > span[aria-hidden="true"] {
      display: inline-block;
      font-size: 20px;
      line-height: 1;
    }
  }
  .react-aria-Dialog footer {
    position: sticky;
    inset-block-end: 0;
    z-index: 1;
    background: var(--layer);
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
  @media (width < 48rem) {
    & {
      padding: 12px;
    }
    > .react-aria-Modal {
      max-block-size: calc(100dvh - 24px);
    }
    .react-aria-Dialog footer {
      padding-block-end: calc(var(--space-4) + env(safe-area-inset-bottom));
    }
  }
`;
