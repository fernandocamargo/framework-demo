import { css } from "framework";

/* The frame of the sheet: a title block above, a foot below, and two construction lines between them. */
export default () => css`
  & {
    --edge: max(0px, calc((100% - var(--content-width)) / 2));
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
    min-block-size: 100dvh;
    color: var(--ink);
  }

  /* The title block. Its cells stand between hairlines, and its lower rule runs edge to edge. */
  > header {
    position: sticky;
    inset-block-start: 0;
    z-index: 10;
    display: flex;
    align-items: stretch;
    min-block-size: var(--header);
    padding-inline: var(--edge);
    border-block-end: 1px solid var(--line);
    background: var(--paper);
    transition: background-color var(--ambient) var(--ease-move);
    view-transition-name: title-block;
  }
  > header > a[href="#main"] {
    position: absolute;
    inset-block-start: 8px;
    inset-inline-start: 12px;
    z-index: 1;
    padding: 8px 14px;
    background: var(--ink);
    color: var(--sheet);
    font-weight: 600;
    text-decoration: none;
    clip-path: inset(50%);
    &:focus {
      clip-path: none;
    }
  }
  > header > h1 {
    display: flex;
    flex: none;
    align-items: center;
    padding-inline: var(--gutter);
    border-inline: 1px solid var(--line);
    font: 700 15px / 1 var(--heading);
    letter-spacing: -0.03em;
  }
  > header > nav {
    display: flex;
    flex: 1;
    min-inline-size: 0;
    padding-inline: 6px;
  }
  > header > nav > a {
    position: relative;
    display: flex;
    align-items: center;
    padding-inline: 12px;
    background: transparent;
    color: var(--dim);
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    transition: color var(--touch) linear;
    &:hover {
      background: transparent;
      color: var(--ink);
    }
    /* The current sheet is marked the way a drawing marks the part that changed: with a heavier stroke. */
    &[aria-current="page"] {
      color: var(--ink);
    }
    &[aria-current="page"]::after {
      content: "";
      position: absolute;
      inset: auto 12px -1px;
      block-size: 3px;
      background: var(--ink);
      view-transition-name: current-sheet;
    }
  }
  > header > nav > button {
    display: none;
  }
  > header > [class~="components/app/components/palette"],
  > header > [class~="components/app/components/session"] {
    border-inline-end: 1px solid var(--line);
  }
  > header > [class~="components/app/components/palette"] {
    border-inline-start: 1px solid var(--line);
  }

  /* The machine is reading: a hatched band is drawn under the title block. */
  > header::after {
    content: "";
    position: absolute;
    inset: 100% 0 auto;
    block-size: 5px;
    margin-block-start: 1px;
    border-block-end: 1px solid var(--spot);
    background: var(--hatch) 0 0 / 200% 100%;
    opacity: 0;
    clip-path: inset(0 100% 0 0);
    pointer-events: none;
    transition:
      opacity var(--door-out) var(--ease-leave),
      clip-path 0s linear var(--door-out);
  }
  &:is(
      [aria-busy="true"],
      :has(> main:empty),
      :has(> main > [aria-busy="true"]),
      :has(
        > main > [class~="components/app/routes/orders"] > [aria-busy="true"]
      )
    )
    > header::after {
    opacity: 1;
    clip-path: inset(0);
    animation: hatch-drift 1300ms linear infinite;
    transition:
      opacity var(--touch) linear var(--patience),
      clip-path var(--sheet-in) var(--ease-arrive) var(--patience);
  }

  &:is(
      [aria-busy="true"],
      :has(> main > [aria-busy="true"]),
      :has(
        > main > [class~="components/app/routes/orders"] > [aria-busy="true"]
      )
    )
    > main
    :is(output, [role="status"])::before {
    content: none;
  }
  > output {
    display: none;
  }
  &:is([aria-busy="true"], :has(> main:empty), :has(> main [aria-busy="true"]))
    > output {
    position: fixed;
    inset-block-start: calc(var(--header) + var(--type-page) + 60px);
    inset-inline-start: calc(var(--edge) + var(--gutter) + 1px);
    position-anchor: --waiting-caption;
    top: anchor(bottom);
    left: anchor(left);
    margin-block-start: 4px;
    z-index: 10;
    display: block;
    max-inline-size: calc(100% - 2 * var(--gutter));
    background: var(--paper);
    color: var(--dim);
    font: 500 var(--type-caption) / 16px var(--sans);
    animation: wait-enter 1ms steps(1, end) var(--long-wait) backwards;
  }
  @media (prefers-reduced-motion: reduce) {
    &:is(
        [aria-busy="true"],
        :has(> main:empty),
        :has(> main > [aria-busy="true"]),
        :has(
          > main > [class~="components/app/routes/orders"] > [aria-busy="true"]
        )
      )
      > header::after {
      animation: wait-enter 1ms steps(1, end) var(--patience) backwards !important;
      clip-path: none;
    }
    > output {
      animation: wait-enter 1ms steps(1, end) var(--long-wait) backwards !important;
    }
  }
  &:has(~ aside, ~ .react-aria-ModalOverlay) > footer:popover-open {
    display: none;
  }
  /* The sheet. */
  > main {
    inline-size: min(var(--content-width), 100%);
    justify-self: center;
    min-inline-size: 0;
    padding: 40px var(--gutter) 64px;
    border-inline: 1px solid var(--line);
    scroll-margin-block-start: calc(var(--header) + 16px);
    view-transition-name: page;
  }
  &:has(~ [class~="components/app/components/modal"]) > main {
    view-transition-name: none;
  }

  /* The foot. */
  > footer[popover] {
    position: sticky;
    inset: auto;
    inset-block-end: 0;
    z-index: 10;
    display: flex;
    align-items: stretch;
    inline-size: 100%;
    max-inline-size: none;
    max-block-size: none;
    min-block-size: var(--footer);
    margin: 0;
    padding: 0 var(--edge);
    border: 0;
    border-block-start: 1px solid var(--line);
    background: var(--paper);
    box-shadow: none;
    color: var(--ink);
    overflow: visible;
    transition: background-color var(--ambient) var(--ease-move);
    view-transition-name: foot;
    > * {
      display: flex;
    }
    > :is(button, [role="button"]),
    > div > :is(button, [role="button"]) {
      block-size: auto;
      min-block-size: calc(var(--footer) - 1px);
      padding-inline: 14px;
      border: 0;
      border-inline-start: 1px solid var(--line);
      background: transparent;
      color: var(--dim);
      font: 500 var(--type-caption) / 1 var(--sans);
      translate: none;
      &:is(:hover, [data-hovered]) {
        background: var(--paper-2);
        color: var(--ink);
      }
    }
    > :first-child {
      margin-inline-end: auto;
    }
    > :first-child > button {
      padding-inline: var(--gutter);
      border-inline-end: 1px solid var(--line);
    }
    > :nth-last-child(2):is(button),
    > :nth-last-child(2) > :is(button, [role="button"]) {
      border-inline-end: 1px solid var(--line);
    }
    > button[popovertargetaction="hide"] {
      display: none;
    }
  }

  @media (width < 72rem) {
    > header > h1,
    > main {
      border-inline: 0;
    }
    > header > [class~="components/app/components/session"],
    > footer[popover] > :nth-last-child(2):is(button),
    > footer[popover] > :nth-last-child(2) > :is(button, [role="button"]),
    > footer[popover] > :first-child > button {
      border-inline-end: 0;
    }
    > header > nav {
      border-inline-start: 1px solid var(--line);
    }
    > footer[popover] > :first-child > button {
      border-inline-start: 0;
    }
  }

  /* A phone: the sheets move to a bar under the thumb, and the tools to a sheet that rises from it. */
  @media (width < 48rem) {
    > header > h1 {
      margin-inline-end: auto;
    }
    > header > nav {
      position: fixed;
      inset: auto 0 0;
      z-index: 20;
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      min-block-size: calc(56px + env(safe-area-inset-bottom));
      padding: 0 0 env(safe-area-inset-bottom);
      border: 0;
      border-block-start: 1px solid var(--line);
      background: var(--paper);
      transition: background-color var(--ambient) var(--ease-move);
      view-transition-name: tabs;
      > a,
      > button {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        min-inline-size: 0;
        min-block-size: 55px;
        padding-inline: 2px;
        border: 0;
        background: transparent;
        color: var(--dim);
        font: 500 12px / 1 var(--sans);
        letter-spacing: -0.01em;
        translate: none;
      }
      > a[aria-current="page"]::after {
        inset: -1px 10px auto;
      }
    }
    &:has(> footer:popover-open) > header > nav > button {
      background: var(--ink);
      color: var(--sheet);
    }
    > main {
      padding-block: 24px calc(96px + env(safe-area-inset-bottom));
    }
    > footer[popover] {
      position: fixed;
      inset: auto 0 calc(56px + env(safe-area-inset-bottom));
      display: none;
      grid-template-columns: minmax(0, 1fr);
      inline-size: 100%;
      max-block-size: calc(100dvh - 144px - env(safe-area-inset-bottom));
      padding: 0;
      anchor-name: --tools;
      view-transition-name: none;
      border-block-start: 1px solid var(--line);
      background: var(--sheet);
      overflow: auto;
      translate: 0 100%;
      transition:
        translate var(--sheet-out) var(--ease-leave),
        display var(--sheet-out) allow-discrete,
        overlay var(--sheet-out) allow-discrete;
      &:popover-open {
        display: grid;
        translate: 0 0;
        transition:
          translate var(--sheet-in) var(--ease-arrive),
          display var(--sheet-in) allow-discrete,
          overlay var(--sheet-in) allow-discrete;
        @starting-style {
          translate: 0 100%;
        }
      }
      &::backdrop {
        background: var(--scrim);
      }
      > :is(button, [role="button"]),
      > div > :is(button, [role="button"]) {
        justify-content: start;
        inline-size: 100%;
        block-size: auto;
        min-block-size: 52px;
        padding-inline: var(--gutter);
        border: 0;
        border-block-end: 1px solid var(--pencil);
        color: var(--ink);
        font-size: var(--type-text);
      }
      > div,
      > div:first-child {
        display: grid;
        margin: 0;
      }
      > :first-child > button,
      > :nth-last-child(2):is(button),
      > :nth-last-child(2) > :is(button, [role="button"]) {
        border-inline: 0;
      }
      > button[popovertargetaction="hide"] {
        order: -1;
        display: flex;
        justify-content: end;
        min-block-size: 44px;
        color: var(--dim);
        font-size: var(--type-caption);
      }
    }
  }
`;
