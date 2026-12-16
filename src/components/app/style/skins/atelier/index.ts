import { css } from "framework";

export default () => css`
  & {
    --dock-bottom: calc(20px + env(safe-area-inset-bottom));
    --tabs-bottom: calc(12px + env(safe-area-inset-bottom));
    --tools-bottom: calc(76px + env(safe-area-inset-bottom));
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    min-block-size: 100dvh;
  }
  > header {
    position: sticky;
    inset-block-start: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: var(--space-3);
    min-block-size: var(--header);
    padding-inline: var(--gutter);
    border-block-end: 1px solid var(--border);
    &::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      background: color-mix(in srgb, var(--bg) 84%, transparent);
      backdrop-filter: blur(14px);
    }
  }
  &[aria-busy="true"] > header::after,
  > header:has(> [aria-busy="true"][hidden])::after {
    content: "";
    position: absolute;
    inset: auto auto -1px 0;
    inline-size: 24%;
    block-size: 2px;
    background: var(--accent);
    pointer-events: none;
    animation: masthead-travel var(--ambient) var(--ease-move) infinite;
  }
  @keyframes masthead-travel {
    0% {
      opacity: 0;
    }
    24%,
    76% {
      opacity: 1;
    }
    100% {
      opacity: 0;
      translate: 316.666% 0;
    }
  }
  > header > a[href="#main"] {
    position: absolute;
    inset: 8px auto auto 12px;
    z-index: 1;
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-s);
    background: var(--accent);
    color: var(--on-accent);
    clip-path: inset(50%);
    &:focus {
      clip-path: none;
    }
  }
  > header > h1 {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-inline-end: auto;
    font: 400 22px / 1 var(--heading);
    letter-spacing: -0.02em;
    &::before {
      content: "";
      flex: none;
      inline-size: 6px;
      block-size: 6px;
      border-radius: var(--radius-full);
      background: var(--accent);
    }
  }
  > header > nav > :is(a, button) {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-inline-size: 0;
    min-block-size: var(--control);
    padding-inline: 3px;
    border: 0;
    border-radius: var(--radius-s);
    background: transparent;
    color: var(--subtle);
    font: 550 var(--type-small) / 1.15 var(--sans);
    text-align: center;
    text-decoration: none;
    overflow-wrap: anywhere;
    transition:
      background-color var(--touch) var(--ease),
      color var(--touch) var(--ease);
    &:is(:hover, [data-hovered]) {
      background: var(--surface-2);
      color: var(--text);
    }
    &[aria-current="page"] {
      color: var(--text);
      &::after {
        content: "";
        position: absolute;
        inset: auto 8px 0;
        block-size: 1.5px;
        background: var(--accent);
        view-transition-name: current-sheet;
      }
    }
  }
  > main {
    justify-self: center;
    inline-size: min(100%, var(--content-width));
    min-inline-size: 0;
    padding: clamp(24px, 4vw, 48px) var(--gutter) var(--space-7);
    scroll-margin-block-start: calc(var(--header) + var(--space-3));
  }

  > footer[popover] {
    color: var(--text);
    border: 1px solid var(--border-strong);
    background: color-mix(in srgb, var(--surface) 88%, transparent);
    backdrop-filter: blur(16px);
    box-shadow: var(--lift-small);
    > :is(button, [role="button"]),
    > div > :is(button, [role="button"]) {
      border: 0;
      background: transparent;
      color: var(--subtle);
      &:is(:hover, [data-hovered]) {
        background: var(--surface-2);
        color: var(--text);
      }
    }
  }

  @media (width >= 64rem) {
    > header {
      gap: var(--space-5);
      background: color-mix(in srgb, var(--bg) 84%, transparent);
      backdrop-filter: blur(14px);
      &::before {
        content: none;
      }
    }
    > header > nav {
      display: flex;
      gap: clamp(12px, 2vw, 36px);
      margin-inline-end: auto;
    }
    > header > nav > :is(a, button) {
      padding-inline: var(--space-2);
      white-space: nowrap;
    }
    > header > nav > button {
      display: none;
    }
    > main {
      padding: 56px var(--gutter) 112px;
    }
    > footer[popover] {
      position: fixed;
      inset: auto auto var(--dock-bottom) 50%;
      z-index: 20;
      display: flex;
      align-items: center;
      gap: var(--space-1);
      inline-size: max-content;
      max-inline-size: calc(100% - 32px);
      min-block-size: var(--footer);
      padding: var(--space-1);
      overflow: visible;
      translate: -50% 0;
      clip-path: none;
      opacity: 1;
      transition: none;
      > :where(:not(:first-child, [popovertargetaction="hide"])) {
        border-inline-start: 1px solid var(--border);
        padding-inline-start: var(--space-1);
      }
      > button[popovertargetaction="hide"] {
        display: none;
      }
    }
  }

  @media (width < 64rem) {
    > header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) var(--control) clamp(
          6.75rem,
          34vw,
          9rem
        );
      gap: var(--space-2);
    }
    > header > [class~="components/app/components/palette"] {
      grid-column: 2;
    }
    > header > [class~="components/app/components/session"] {
      grid-column: 3;
    }
    > header > [class~="components/app/components/palette"] {
      grid-column: 2;
    }
    > header > [class~="components/app/components/session"] {
      grid-column: 3;
    }
    > header > nav {
      position: fixed;
      inset: auto 12px var(--tabs-bottom);
      z-index: 20;
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 2px;
      inline-size: min(38rem, calc(100% - 24px));
      margin-inline: auto;
      padding: 4px;
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-l);
      background: color-mix(in srgb, var(--surface) 90%, transparent);
      backdrop-filter: blur(16px);
      box-shadow: var(--lift-small);
      > :is(a, button) {
        min-block-size: 44px;
        padding-inline: 1px;
        font-size: clamp(9px, 2.5vw, 12px);
      }
    }
    &:has(> footer:popover-open) > header > nav > button {
      background: var(--accent-soft);
      color: var(--link);
    }
    > main {
      padding-block-end: calc(var(--tools-bottom) + var(--space-5));
    }
    > footer[popover]:not(:popover-open):has(:popover-open) {
      position: fixed;
      inset: auto auto 0 0;
      display: block;
      inline-size: 0;
      block-size: 0;
      padding: 0;
      border: 0;
      overflow: hidden;
    }
    > footer[popover] {
      position: fixed;
      inset: auto 0 var(--tools-bottom);
      inline-size: min(30rem, calc(100% - 24px));
      max-block-size: calc(100dvh - var(--header) - var(--tools-bottom) - 12px);
      margin-inline: auto;
      padding: var(--space-2);
      --sheet-in: var(--door-in);
      --sheet-out: var(--door-out);
      &:popover-open {
        display: grid;
        gap: 2px;
      }
      &::backdrop {
        background: var(--overlay);
      }
      > button,
      > div > button {
        justify-content: start;
        inline-size: 100%;
        min-block-size: 44px;
      }
      > button[popovertargetaction="hide"] {
        order: -1;
        justify-self: end;
        inline-size: auto;
      }
    }
  }
`;
