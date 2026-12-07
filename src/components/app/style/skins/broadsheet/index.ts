import { css } from "framework";

export default () => css`
  @keyframes sweep {
    from {
      background-position: -70% 0;
    }
    to {
      background-position: 170% 0;
    }
  }
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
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
    padding: 0
      max(
        var(--gutter),
        calc((100% - var(--content-width)) / 2 + var(--gutter))
      );
    border-block-end: 1px solid var(--border);
    background: var(--bg);
  }
  > header > a[href="#main"] {
    position: absolute;
    inset-block-start: var(--space-2);
    inset-inline-start: var(--space-3);
    z-index: 1;
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-s);
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 600;
    clip-path: inset(50%);
    &:focus {
      clip-path: none;
    }
  }
  > header > h1 {
    flex: none;
    font: 600 var(--type-heading) / 1.4 var(--heading);
    letter-spacing: -0.4px;
  }
  > header > nav {
    display: flex;
    flex: 1;
    gap: var(--space-1);
    min-inline-size: 0;
  }
  > header > nav > a {
    display: flex;
    align-items: center;
    justify-content: center;
    min-block-size: var(--control);
    padding-inline: var(--space-3);
    border-radius: 6px;
    color: var(--muted);
    font-size: var(--type-small);
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    &:hover {
      background: var(--surface-2);
      color: var(--text);
    }
    &[aria-current="page"] {
      background: var(--surface-3);
      color: var(--text);
      box-shadow: none;
    }
  }
  > header > nav > button {
    display: none;
  }
  &[aria-busy="true"] > header::after {
    content: "";
    position: absolute;
    inset: auto 0 -2px;
    block-size: 2px;
    background: linear-gradient(var(--accent) 0 0) 0 0 / 40% 100% no-repeat;
    animation: sweep 900ms var(--ease) infinite;
  }
  > main {
    inline-size: min(var(--content-width), 100%);
    justify-self: center;
    min-inline-size: 0;
    padding: clamp(var(--space-4), 3vw, var(--space-6)) var(--gutter)
      var(--space-7);
    scroll-margin-block-start: calc(var(--header) + var(--space-4));
  }
  > footer[popover] {
    position: sticky;
    inset: auto;
    inset-block-end: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-block-size: var(--footer);
    box-shadow: none;
    inline-size: 100%;
    max-inline-size: none;
    max-block-size: none;
    margin: 0;
    padding: 0
      max(
        var(--gutter),
        calc((100% - var(--content-width)) / 2 + var(--gutter))
      );
    border: 0;
    border-block-start: 1px solid var(--border);
    border-radius: 0;
    background: var(--bg);
    color: var(--text);
    overflow: visible;
    :is(button, [role="button"]) {
      min-block-size: var(--control);
      padding: 6px 12px;
      border: 0;
      background: transparent;
      color: var(--muted);
      font: 500 var(--type-button) / 1.2 var(--sans);
      &:is(:hover, [data-hovered]) {
        background: var(--surface-3);
        color: var(--text);
      }
    }
    > button[popovertargetaction="hide"] {
      display: none;
    }
  }
  @media (width < 48rem) {
    > header {
      gap: var(--space-2);
    }
    > header > h1 {
      margin-inline-end: auto;
    }
    > header > nav {
      position: fixed;
      inset: auto 0 0;
      z-index: 20;
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 0;
      min-block-size: calc(56px + env(safe-area-inset-bottom));
      padding: 0 0 env(safe-area-inset-bottom);
      border-block-start: 1px solid var(--border);
      background: var(--bg);
      > a,
      > button {
        display: flex;
        min-inline-size: 0;
        padding-inline: 2px;
        border: 0;
        align-items: center;
        justify-content: center;
        min-block-size: 56px;
        border-radius: 0;
        background: transparent;
        color: var(--muted);
        font: 500 var(--type-button) / 1.2 var(--sans);
        letter-spacing: -0.2px;
        &[aria-current="page"] {
          background: transparent;
          color: var(--text);
          font-weight: 600;
          box-shadow: inset 0 2px var(--accent);
        }
      }
    }
    > main {
      padding-block-end: calc(6rem + env(safe-area-inset-bottom));
    }
    > footer[popover] {
      position: fixed;
      inset: auto 0 calc(56px + env(safe-area-inset-bottom));
      inline-size: min(32rem, 100%);
      max-block-size: calc(100dvh - 9rem - env(safe-area-inset-bottom));
      margin-inline: auto;
      padding: var(--space-2) var(--space-4) 0;
      border: 1px solid var(--layer-border);
      border-radius: var(--radius-l) var(--radius-l) 0 0;
      background: var(--layer);
      overflow: auto;
      &:not(:popover-open) {
        display: none;
      }
      &:popover-open {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
      }
      gap: 0;
      > button,
      > div > button {
        justify-content: start;
        inline-size: 100%;
        min-block-size: 48px;
        border-radius: 0;
        border-block-end: 1px solid var(--border);
        font-size: var(--type-button);
      }
      > button[popovertargetaction="hide"] {
        order: -1;
        justify-self: end;
        display: inline-flex;
        inline-size: auto;
        min-block-size: 44px;
        border: 0;
      }
    }
  }
  & {
    color-scheme: light;
    font: 16px / 1.5 var(--serif);
    background:
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0.11 0 0 0 0 0.1 0 0 0 0 0.09 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E"),
      var(--bg);
    color: var(--text);
  }
  > header {
    border-block-end: 4px double var(--text);
    background: var(--bg);
  }
  > header > h1 {
    font-family:
      "Old English Text MT", "Blackmoor LET", "UnifrakturMaguntia", var(--serif);
    font-size: clamp(1.5rem, 3vw, 2.4rem);
    font-weight: 400;
    letter-spacing: 0.01em;
  }
  > header > nav > a {
    border-radius: 0;
    text-decoration: underline;
    text-underline-offset: 4px;
    &[aria-current="page"] {
      text-decoration: underline double;
      box-shadow: none;
    }
  }
  > footer[popover] {
    border-block-start: 4px double var(--text);
    background: var(--bg);
  }
  > main {
    inline-size: min(80rem, 100%);
  }
  @media (width < 64rem) {
    > header > nav {
      border-block-start: 4px double var(--text);
      background: var(--bg);
    }
    > header > nav > :is(a, button) {
      font-family: var(--serif);
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0;
      text-transform: none;
      text-decoration: underline;
    }
    &:has(> footer:popover-open) > header > nav > button {
      background: var(--text);
      color: var(--surface);
    }
    > footer[popover] {
      border-radius: 0;
      box-shadow: var(--shadow);
    }
  }
  > output {
    display: none;
  }
`;
