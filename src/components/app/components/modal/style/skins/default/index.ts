import { css } from "framework";

/* A dialog is a sheet laid on tracing paper. It is drawn out from its upper edge, and when it leaves it is
   covered from the lower edge: the route change that closes it is a View Transition (see the app's style). */
export default () => css`
  & {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: start center;
    padding: 72px 24px;
    background: var(--scrim);
    -webkit-backdrop-filter: blur(3px);
    backdrop-filter: blur(3px);
    color: var(--ink);
    view-transition-name: scrim;
    transition:
      background-color var(--sheet-in) linear,
      backdrop-filter var(--sheet-in) linear;
  }
  /* React Aria marks the first frame of an overlay. These are the values that it starts from. */
  &[data-entering] {
    background-color: transparent;
    -webkit-backdrop-filter: blur(0);
    backdrop-filter: blur(0);
  }
  > .react-aria-Modal {
    inline-size: min(46rem, 100%);
    max-block-size: calc(100dvh - 144px);
    overflow-y: auto;
    overscroll-behavior: contain;
    border: 1px solid var(--line);
    background: var(--sheet);
    box-shadow: var(--lift);
    view-transition-name: sheet;
    clip-path: inset(0 -8px -8px -8px);
    transition:
      clip-path var(--sheet-in) var(--ease-arrive),
      translate var(--sheet-in) var(--ease-arrive);
  }
  &[data-entering] > .react-aria-Modal {
    clip-path: inset(0 -8px 100% -8px);
    translate: 0 -8px;
  }
  .react-aria-Dialog {
    position: relative;
    min-inline-size: 0;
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
    padding: 20px 24px;
  }
  .react-aria-Dialog header h2 {
    font: 700 24px / 1.15 var(--heading);
    letter-spacing: -0.035em;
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
  }
  /* The foot of a sheet stays in view: what the person decides is always at hand. */
  .react-aria-Dialog footer {
    position: sticky;
    inset-block-end: 0;
    z-index: 1;
    display: flex;
    justify-content: end;
    align-items: center;
    padding: 16px 24px;
    border-block-start: 1px solid var(--line);
    background: var(--sheet);
  }
  .react-aria-Dialog footer > :is(button, a) + :is(button, a) {
    margin-inline-start: -1px;
  }
  /* A sheet that could not be read. */
  .react-aria-Dialog > section:not([class]) {
    display: grid;
    justify-items: start;
    gap: 12px;
    padding: 20px 24px 24px;
  }
  .react-aria-Dialog > section:not([class]) > h2 {
    font: 700 24px / 1.15 var(--heading);
    letter-spacing: -0.035em;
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
      clip-path: inset(0 -8px -8px -8px);
      translate: 0 100%;
    }
    .react-aria-Dialog header > :is(h2, hgroup) {
      padding: 16px;
    }
    .react-aria-Dialog footer {
      padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
    }
  }
`;
