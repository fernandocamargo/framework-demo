import { css } from "framework";

export default () => css`
  & {
    --rail: 232px;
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
    gap: var(--space-2);
    min-block-size: var(--header);
    padding-inline: var(--gutter);
    border-block-end: 1px solid var(--border);
    background: var(--surface);
  }
  &[aria-busy="true"] > header::after,
  > header:has(> [aria-busy="true"][hidden])::after {
    content: "";
    position: absolute;
    inset: auto auto 0 0;
    inline-size: 24%;
    block-size: 2px;
    background: var(--accent);
    pointer-events: none;
    animation: saas-masthead-travel var(--ambient) ease-in-out infinite;
  }
  @keyframes saas-masthead-travel {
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
    font: 720 17px / 1 var(--heading);
    letter-spacing: -0.045em;
    &::before {
      content: "";
      flex: none;
      inline-size: 24px;
      block-size: 24px;
      border-radius: 7px;
      background:
        linear-gradient(var(--on-accent), var(--on-accent)) 7px 7px / 10px 2px,
        linear-gradient(var(--on-accent), var(--on-accent)) 7px 11px / 10px 2px,
        linear-gradient(var(--on-accent), var(--on-accent)) 7px 15px / 6px 2px,
        var(--accent);
      background-repeat: no-repeat;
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
      background: var(--accent-soft);
      color: var(--link);
      font-weight: 650;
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
    & {
      grid-template-columns: 232px minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr) auto;
    }
    > header {
      grid-area: 1 / 1 / span 2;
      align-self: start;
      flex-direction: column;
      align-items: stretch;
      gap: var(--space-5);
      block-size: 100dvh;
      min-block-size: 0;
      padding: var(--space-5) var(--space-3) var(--space-3);
      overflow-y: auto;
      border-block-end: 0;
      border-inline-end: 1px solid var(--border);
    }
    &[aria-busy="true"] > header::after,
    > header:has(> [aria-busy="true"][hidden])::after {
      inset: 0 auto auto 0;
    }
    > header > h1 {
      margin-inline: var(--space-2);
    }
    > header > nav {
      display: grid;
      gap: var(--space-1);
    }
    > header > nav > a {
      justify-content: start;
      padding-inline: var(--space-3);
      &[aria-current="page"]::before {
        content: "";
        position: absolute;
        inset: 8px auto 8px 0;
        inline-size: 2px;
        border-radius: var(--radius-full);
        background: var(--accent);
      }
    }
    > header > nav > button {
      display: none;
    }
    > main {
      grid-area: 1 / 2;
      scroll-margin-block-start: var(--space-3);
    }
    > footer[popover] {
      position: sticky;
      inset: auto;
      inset-block-end: 0;
      z-index: 10;
      grid-area: 2 / 2;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-1);
      inline-size: 100%;
      max-inline-size: none;
      max-block-size: none;
      min-block-size: var(--footer);
      padding: 6px var(--gutter);
      overflow: visible;
      border: 0;
      border-block-start: 1px solid var(--border);
      border-radius: 0;
      background: var(--surface);
      box-shadow: none;
      > :first-child {
        margin-inline-end: auto;
      }
      > button[popovertargetaction="hide"] {
        display: none;
      }
    }
  }

  @media (width < 64rem) {
    > header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 48px 7.5rem;
    }
    > header > [class~="components/app/components/palette"] {
      grid-column: 2;
    }
    > header > [class~="components/app/components/session"] {
      grid-column: 3;
    }
    > header > nav {
      position: fixed;
      inset: auto 10px var(--tabs-bottom);
      z-index: 20;
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 2px;
      inline-size: min(38rem, calc(100% - 20px));
      margin-inline: auto;
      padding: 4px;
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-l);
      background: var(--surface);
      box-shadow: var(--shadow);
      > :is(a, button) {
        min-block-size: 44px;
        font-size: clamp(10px, 2.8vw, 13px);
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
      inline-size: min(30rem, calc(100% - 20px));
      max-block-size: calc(100dvh - var(--header) - var(--tools-bottom) - 12px);
      margin-inline: auto;
      padding: var(--space-2);
      anchor-name: --tools;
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
