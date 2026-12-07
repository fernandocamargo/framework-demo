import { css } from "framework";

/* Preferences: the first cell of the foot, and a sheet that is drawn up out of the foot's rule. */
export default () => css`
  & {
    display: flex;
  }
  > button {
    anchor-name: --preferences;
  }
  &&:has([popover]:popover-open) > button[popovertarget] {
    background: var(--ink);
    color: var(--sheet);
  }
  [popover] {
    inset: auto auto calc(var(--footer) + env(safe-area-inset-bottom))
      max(0px, calc((100vw - var(--content-width)) / 2));
    inline-size: min(21rem, 100vw);
    padding: 0 0 16px;
    box-shadow: var(--lift-small);
    text-align: start;
    clip-path: inset(100% -8px -8px -8px);
    translate: 0 6px;
    transition:
      clip-path var(--door-out) var(--ease-leave),
      translate var(--door-out) var(--ease-leave),
      display var(--door-out) allow-discrete,
      overlay var(--door-out) allow-discrete;
  }
  [popover]:popover-open {
    clip-path: inset(0 -8px -8px -8px);
    translate: 0 0;
    transition:
      clip-path var(--door-in) var(--ease-arrive),
      translate var(--door-in) var(--ease-arrive),
      display var(--door-in) allow-discrete,
      overlay var(--door-in) allow-discrete;
    @starting-style {
      clip-path: inset(100% -8px -8px -8px);
      translate: 0 6px;
    }
  }
  @supports (position-area: block-start span-inline-end) {
    [popover] {
      inset: auto;
      position-anchor: --preferences;
      position-area: block-start span-inline-end;
      margin: 0 0 0 -1px;
    }
  }
  [popover] > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    padding-inline-start: 16px;
    border-block-end: 1px solid var(--line);
  }
  [popover] > header > h2 {
    font: 700 var(--type-text) / var(--lh) var(--heading);
    letter-spacing: -0.01em;
  }
  [popover] > header > button {
    inline-size: 44px;
    block-size: 44px;
    min-block-size: 44px;
    padding: 0;
    border: 0;
    border-inline-start: 1px solid var(--line);
    background: transparent;
    color: var(--ink);
    font-size: 0;
    > span[aria-hidden="true"] {
      font: 400 20px / 1 var(--sans);
    }
    &:hover {
      background: var(--ink);
      color: var(--sheet);
    }
  }
  fieldset {
    padding: 14px 16px 0;
  }
  legend {
    float: inline-start;
    inline-size: 100%;
    margin-block-end: 6px;
    padding: 0;
  }
  menu {
    display: flex;
    clear: both;
    margin: 0;
    padding: 0 0 0 1px;
    list-style: none;
  }
  @media (width < 48rem) {
    [popover] {
      inset: auto 0 calc(56px + env(safe-area-inset-bottom));
      inline-size: 100%;
      max-inline-size: none;
      border-inline: 0;
      box-shadow: none;
    }
    /* On a phone the sheet of preferences covers the sheet of tools that it came from. */
    @supports (position-area: block-start span-inline-end) {
      [popover] {
        inset: auto 0 calc(56px + env(safe-area-inset-bottom));
        inset-block-start: anchor(--tools top);
        block-size: auto;
        position-anchor: --tools;
        position-area: none;
        margin: 0;
      }
    }
  }
`;
