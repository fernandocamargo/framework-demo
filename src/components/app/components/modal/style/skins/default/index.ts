import { css } from "framework";

/* A dialog is a solid sheet laid on tracing paper. It arrives whole and commits cleanly without
   slicing content or shadow; route transitions coordinate scrim and sheet via View Transitions. */
export default () => css`
  & {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: start center;
    padding: clamp(32px, 7vh, 72px) 24px;
    background: var(--scrim);
    -webkit-backdrop-filter: var(--scrim-filter);
    backdrop-filter: var(--scrim-filter);
    color: var(--ink);
    view-transition-name: scrim;
    transition:
      background-color 140ms var(--ease-arrive),
      backdrop-filter 140ms var(--ease-arrive);
  }
  /* React Aria marks the first frame of a direct mount; suppress when a View Transition owns arrival. */
  &[data-entering] {
    background-color: transparent;
    -webkit-backdrop-filter: blur(0);
    backdrop-filter: blur(0);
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
    border: 1px solid var(--line);
    background: var(--sheet);
    box-shadow: var(--lift);
    view-transition-name: sheet;
    transform-origin: center top;
    opacity: 1;
    translate: 0 0;
    scale: 1;
    transition:
      opacity 180ms var(--ease-arrive) 25ms,
      translate 240ms var(--ease-arrive) 25ms,
      scale 240ms var(--ease-arrive) 25ms,
      box-shadow 240ms var(--ease-arrive) 25ms;
  }
  &[data-entering] > .react-aria-Modal {
    opacity: 0;
    translate: 0 8px;
    scale: 0.972;
    box-shadow: 0 0 0 var(--shadow-ink);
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
    min-block-size: 0;
    max-block-size: 100%;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 0;
    border: 0;
    background: transparent;
    box-shadow: none;
    outline: none;
  }
  /* The head of a sheet: its title, and the cell that closes it. */
  .react-aria-Dialog header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: stretch;
    border-block-end: 1px solid var(--line);
  }
  .react-aria-Dialog header > :is(h2, hgroup) {
    min-inline-size: 0;
    padding: 18px 24px;
  }
  .react-aria-Dialog header h2 {
    font: 700 22px / 1.15 var(--heading);
    letter-spacing: -0.03em;
  }
  .react-aria-Dialog header hgroup > p {
    margin-block-start: 4px;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
  }
  .react-aria-Dialog header > button {
    inline-size: 56px;
    block-size: auto;
    min-block-size: 56px;
    padding: 0;
    border: 0;
    border-inline-start: 1px solid var(--line);
    background: transparent;
    font-size: 0;
    translate: none;
    > span[aria-hidden="true"] {
      font: 400 24px / 1 var(--sans);
    }
    &:is(:hover, [data-hovered]) {
      background: var(--ink);
      color: var(--sheet);
    }
    &:is([data-focus-visible], :focus-visible) {
      outline-offset: -4px;
    }
  }
  /* The foot of a sheet stays in view: what the person decides is always at hand. */
  .react-aria-Dialog footer {
    position: sticky;
    inset-block-end: 0;
    z-index: 1;
    display: flex;
    justify-content: end;
    align-items: center;
    padding: 14px 24px;
    border-block-start: 1px solid var(--line);
    background: var(--sheet);
  }
  .react-aria-Dialog footer > :is(button, a) + :is(button, a) {
    margin-inline-start: -1px;
  }
  /* Keep lazy-loaded dialog fallbacks at sheet proportions so the modal does not jump in height. */
  .react-aria-Dialog > article[aria-busy="true"]:not([class]) {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    min-block-size: min(34rem, calc(100dvh - 12rem));
  }
  .react-aria-Dialog
    > article[aria-busy="true"]:not([class])
    > ul[aria-hidden="true"] {
    display: grid;
    align-content: start;
    gap: 14px;
    margin: 0;
    padding: 24px;
    list-style: none;
    > li {
      block-size: 56px;
      border: 1px solid color-mix(in srgb, var(--pencil) 65%, transparent);
      background: var(--interim-gradient);
      background-size: 260% 100%;
      background-position: 100% 0;
      box-shadow: var(--interim-shadow);
    }
    > li:first-child {
      block-size: 160px;
    }
    @media (prefers-reduced-motion: no-preference) {
      > li {
        animation: framework-interim-breathe 2200ms
          cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
      }
    }
  }
  /* A sheet that could not be read. */
  .react-aria-Dialog > section:not([class]) {
    display: grid;
    justify-items: start;
    gap: 12px;
    padding: 20px 24px 24px;
  }
  .react-aria-Dialog > section:not([class]) > h2 {
    font: 700 22px / 1.15 var(--heading);
    letter-spacing: -0.03em;
  }
  .react-aria-Dialog > [role="alert"] {
    margin: 20px 24px 24px;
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
    .react-aria-Dialog header > :is(h2, hgroup) {
      padding: 16px;
    }
    .react-aria-Dialog footer {
      padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
    }
  }
`;
