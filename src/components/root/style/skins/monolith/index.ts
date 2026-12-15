import { css } from "framework";

export default () => css`
  & {
    --bg: #f2f1ed;
    --surface: #ffffff;
    --surface-2: #e7e5de;
    --surface-3: #dbd8ce;
    --surface-4: #cfccc0;
    --plate: #e7e5de;
    --text: #111214;
    --muted: #555961;
    --subtle: var(--muted);
    --border: #d2d0c7;
    --border-strong: #9f9c92;
    --border-tertiary: var(--border);
    --border-control: var(--border-strong);
    --accent: #b84400;
    --accent-hover: #993800;
    --accent-pressed: #7c2d00;
    --accent-soft: rgb(184 68 0 / 10%);
    --link: var(--accent);
    --on-accent: #ffffff;
    --on-accent-hover: #ffffff;
    --danger: #b42318;
    --danger-soft: #fae8e6;
    --warn: #925206;
    --warn-soft: #f5ebd8;
    --ok: #17663a;
    --ok-soft: #e2f1e8;
    --overlay: rgb(17 18 20 / 48%);
    --scrim-filter: none;
    --shadow: none;
    --lift-small: none;
    --shadow-card: none;

    --paper: var(--bg);
    --paper-2: var(--surface-2);
    --paper-3: var(--surface-3);
    --sheet: var(--surface);
    --ink: var(--text);
    --dim: var(--muted);
    --line: var(--border);
    --pencil: var(--border);
    --spot: var(--accent);
    --scrim: var(--overlay);
    --lift: none;
    --shadow-ink: transparent;
    --layer: var(--surface);
    --layer-border: var(--border-strong);
    --field-surface: var(--surface);
    --selected: var(--accent);
    --placeholder: color-mix(in srgb, var(--surface-2) 72%, var(--surface));
    --interim-fill: var(--placeholder);
    --interim-sheen: color-mix(in srgb, var(--surface) 88%, var(--surface-2));
    --interim-border: transparent;
    --interim-shadow: none;
    --interim-gradient: linear-gradient(
      105deg,
      var(--interim-fill) 0%,
      var(--interim-fill) 36%,
      var(--interim-sheen) 50%,
      var(--interim-fill) 64%,
      var(--interim-fill) 100%
    );
    --interim-radius: 0px;
    --rating-track: var(--surface-4);
    --image-blend: multiply;
    --chevron: none;
    --hatch: var(--surface-2);
    --map-filter: none;
    --ring: none;

    --sans:
      "Inter Variable", "Inter Fallback", ui-sans-serif, system-ui, sans-serif;
    --heading: var(--sans);
    --mono:
      "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    --type-page: clamp(30px, 4.2vw, 48px);
    --type-display: var(--type-page);
    --type-title: 24px;
    --type-heading: 20px;
    --type-panel: 18px;
    --type-text: 14px;
    --type-body: var(--type-text);
    --type-small: 12.5px;
    --type-caption: 0.6875rem;
    --type-button: 13px;
    --type-mono: 0.6875rem;
    --type-value: 30px;
    --lh: 21px;
    --weight-panel: 600;
    --tracking-panel: -0.035em;

    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 24px;
    --space-6: 32px;
    --space-7: 48px;
    --radius-xs: 0px;
    --radius-s: 0px;
    --radius: 0px;
    --radius-l: 0px;
    --radius-full: 0px;
    --control: 44px;
    --field: 44px;
    --header: 60px;
    --footer: 44px;
    --lab-bottom: calc(var(--footer) + 28px + env(safe-area-inset-bottom));
    --segment: var(--control);
    --account-row: var(--control);
    --content-width: 82rem;
    --gutter: clamp(14px, 4vw, 48px);
    --popover-gap: 12px;

    min-block-size: 100dvh;
    color-scheme: light;
    background: var(--bg);
    color: var(--text);
    font: 400 var(--type-body) / var(--lh) var(--sans);
    font-optical-sizing: auto;
  }

  &[data-mode="dark"] {
    --bg: #0a0b0d;
    --surface: #121418;
    --surface-2: #181b21;
    --surface-3: #20242c;
    --surface-4: #292e38;
    --plate: #181b21;
    --text: #f2f0ea;
    --muted: #9297a3;
    --border: #252a34;
    --border-strong: #3c4352;
    --accent: #c8ff32;
    --accent-hover: #d7ff66;
    --accent-pressed: #b0e817;
    --accent-soft: rgb(200 255 50 / 12%);
    --on-accent: #0a0b0d;
    --on-accent-hover: #0a0b0d;
    --danger: #ff5c5c;
    --danger-soft: rgb(255 92 92 / 14%);
    --warn: #f5b942;
    --warn-soft: rgb(245 185 66 / 14%);
    --ok: #4ade80;
    --ok-soft: rgb(74 222 128 / 14%);
    --overlay: rgb(6 7 9 / 72%);
    --shadow: none;
    --lift-small: none;
    --shadow-card: none;
    --lift: none;
    --image-blend: normal;
    --map-filter: brightness(0.76) contrast(1.08) saturate(0.8);
    --placeholder: color-mix(in srgb, var(--surface-2) 82%, var(--surface));
    --interim-sheen: color-mix(in srgb, var(--surface-3) 76%, var(--text) 8%);
    --interim-shadow: none;
    color-scheme: dark;
  }

  :root:has(&) {
    --ease: var(--ease-arrive);
    --ease-arrive: cubic-bezier(0.22, 1, 0.36, 1);
    --ease-leave: cubic-bezier(0.55, 0, 1, 0.45);
    --ease-move: cubic-bezier(0.65, 0, 0.35, 1);
    --motion-enter: 220ms cubic-bezier(0.22, 1, 0.36, 1);
    --motion-exit: 560ms cubic-bezier(0.55, 0, 1, 0.45);
    --touch: 45ms;
    --door-in: 220ms;
    --door-out: 560ms;
    --sheet-in: 220ms;
    --sheet-out: 560ms;
    --stagger-step: 32ms;
    --ambient: 2200ms;
    --index-in: 140ms;
    --index-out: 360ms;
    color-scheme: light;
    background: #f2f1ed;
  }
  :root:has(&[data-mode="dark"]) {
    color-scheme: dark;
    background: #0a0b0d;
  }

  @media (pointer: fine) {
    & {
      --control: 34px;
      --field: 38px;
      --header: 64px;
      --footer: 42px;
      --segment: 32px;
    }
  }

  :where(h1, h2, h3, h4, h5, h6, figcaption) {
    text-wrap: balance;
  }
  :where(p) {
    text-wrap: pretty;
  }
  :where(h1, h2, h3) {
    color: var(--text);
    font-family: var(--heading);
    font-weight: 600;
    letter-spacing: -0.035em;
    overflow-wrap: anywhere;
  }
  :where(h1, h2) {
    font-size: var(--type-page);
    line-height: 1.02;
  }
  :where(h3) {
    font-size: var(--type-heading);
    line-height: 1.15;
  }
  :where(header p, small, time) {
    color: var(--subtle);
  }
  :where(small) {
    font-size: var(--type-caption);
  }
  :where(data, time, output) {
    font-variant-numeric: tabular-nums;
  }
  :where(a, .react-aria-Link) {
    color: var(--link);
    text-underline-offset: 3px;
  }
  :where(a, .react-aria-Link):is(:hover, [data-hovered]) {
    text-decoration: underline;
  }

  :where(
    button,
    .react-aria-Button,
    menu > li > .react-aria-Link,
    footer .react-aria-Link
  ) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    min-block-size: var(--control);
    padding: 4px 12px;
    border: 1px solid var(--border-control);
    border-radius: 0px;
    background: var(--surface);
    color: var(--text);
    box-shadow: none;
    font: 550 var(--type-button) / 1.2 var(--sans);
    text-decoration: none;
    cursor: pointer;
    transition:
      background-color var(--touch) var(--ease),
      border-color var(--touch) var(--ease),
      color var(--touch) var(--ease);
  }
  :where(button, .react-aria-Button):is(:hover, [data-hovered]) {
    background-color: var(--surface-2);
    border-color: var(--ink);
  }
  :where(
    button[type="submit"],
    .react-aria-Link:has(> [itemtype="https://schema.org/CreateAction"])
  ) {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--on-accent);
  }
  :where(
    button[type="submit"],
    .react-aria-Link:has(> [itemtype="https://schema.org/CreateAction"])
  ):is(:hover, [data-hovered]) {
    border-color: var(--accent-hover);
    background: var(--accent-hover);
    color: var(--on-accent-hover);
  }
  :where(button, .react-aria-Button):is(:active, [data-pressed]) {
    background: var(--surface-3);
    border-color: var(--ink);
  }
  :where(button[type="submit"]):is(:active, [data-pressed]) {
    border-color: var(--accent-pressed);
    background: var(--accent-pressed);
    color: var(--on-accent);
  }
  :where(button, .react-aria-Button):is(:disabled, [data-disabled]) {
    border-style: dashed;
    border-color: var(--border);
    background: var(--surface-2);
    color: var(--muted);
    cursor: default;
  }
  :where(button, .react-aria-Button):is([data-pending], [aria-busy="true"]):not(
      [data-tour-open="true"]
    ) {
    cursor: progress;
    background-color: var(--surface-2);
    border-color: var(--ink);
    color: var(--ink);
    animation: monolith-breathe var(--ambient) var(--ease-move) infinite;
  }

  :where(
    input:not([type="checkbox"], [type="radio"], [type="range"]),
    select,
    textarea
  ) {
    min-inline-size: 0;
    min-block-size: var(--field);
    padding: 5px 10px;
    border: 1px solid var(--border-control);
    border-radius: 0px;
    background: var(--field-surface);
    color: var(--text);
    box-shadow: none;
    font: 400 var(--type-body) / var(--lh) var(--sans);
    letter-spacing: normal;
    text-transform: none;
    transition: border-color var(--touch) var(--ease);
  }
  :where(
      input:not([type="checkbox"], [type="radio"], [type="range"]),
      select,
      textarea
    ):hover:not(:disabled) {
    border-color: var(--ink);
  }
  :where(input, select, textarea) {
    accent-color: var(--accent);
  }
  :where(input, textarea)::placeholder {
    color: var(--subtle);
    opacity: 1;
  }
  :where(label, legend) {
    color: var(--subtle);
    font-weight: 500;
  }
  :where(label, legend, thead th, kbd) {
    font-family: var(--mono);
    font-size: 0.6875rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  :where(label):has(
    > :is(input:not([type="checkbox"], [type="radio"]), select, textarea)
  ) {
    display: grid;
    gap: var(--space-1);
    min-inline-size: 0;
  }
  :where(fieldset) {
    min-inline-size: 0;
    border: 0;
  }
  :where([aria-invalid="true"]) {
    border-color: var(--danger);
  }
  :where(label:has(> [aria-invalid="true"]) + span[id]) {
    color: var(--danger);
    font-size: var(--type-caption);
  }
  :where(:focus-visible, [data-focus-visible]) {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    box-shadow: none;
  }

  :where(kbd) {
    display: inline-block;
    min-inline-size: 20px;
    padding: 1px 6px;
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface-2);
    color: var(--subtle);
    font: 500 0.6875rem / 16px var(--mono);
    letter-spacing: 0.14em;
    text-align: center;
    text-transform: uppercase;
    white-space: nowrap;
  }
  :where(table) {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }
  :where(th, td) {
    padding: 8px 12px;
    border-block-end: 1px solid var(--border);
    text-align: start;
  }

  :where(dialog, [role="dialog"], [role="alertdialog"], [popover]) {
    border: 1px solid var(--layer-border);
    border-radius: 0px;
    background: var(--layer);
    color: var(--text);
    font: inherit;
    box-shadow: none;
  }
  :where([popover]) {
    position: fixed;
    max-inline-size: calc(100vw - 24px);
    max-block-size: calc(100dvh - 32px);
    margin: 0;
    padding: var(--space-4);
    overflow: auto;
    --aperture-time: var(--sheet-out);
    --aperture-ease: var(--ease-leave);
    clip-path: inset(0 0 100% 0);
    opacity: 0;
    transition:
      clip-path var(--aperture-time) var(--aperture-ease),
      opacity var(--aperture-time) var(--aperture-ease),
      display var(--aperture-time) allow-discrete,
      overlay var(--aperture-time) allow-discrete;
    &:popover-open {
      --aperture-time: var(--sheet-in);
      --aperture-ease: var(--ease-arrive);
      clip-path: inset(0 0 0 0);
      opacity: 1;
      @starting-style {
        clip-path: inset(0 0 100% 0);
        opacity: 0;
      }
    }
  }
  :where([role="alert"], [role="note"]) {
    padding: var(--space-3) var(--space-4);
    border: 1px solid currentColor;
    border-radius: 0px;
    background: var(--warn-soft);
    color: var(--warn);
    overflow-wrap: anywhere;
  }
  :where([role="alert"]:has(> [href="https://schema.org/FailedActionStatus"])) {
    background: var(--danger-soft);
    color: var(--danger);
  }
  :where(progress) {
    accent-color: var(--accent);
  }

  :where(
    :is(section, article, div)[aria-busy="true"] > ul[aria-hidden="true"]
  ) {
    display: grid;
    gap: var(--space-2);
    padding: 0;
    list-style: none;
    > li {
      min-block-size: 52px;
      border: 1px solid var(--border);
      border-radius: 0px;
      background: var(--interim-gradient);
      background-size: 260% 100%;
      background-position: 100% 0;
      box-shadow: none;
      animation: monolith-shimmer 2200ms cubic-bezier(0.25, 0.1, 0.25, 1)
        infinite;
    }
  }
  header > button[aria-label]:has(> span[aria-hidden="true"]) {
    gap: 0;
    font-size: 0;
  }
  header > button[aria-label] > span[aria-hidden="true"] {
    display: inline-block;
    line-height: 1;
  }

  @keyframes status-sheen {
    0%,
    42% {
      background-position: 100% 0;
    }
    100% {
      background-position: 0% 0;
    }
  }
  @media (prefers-reduced-motion: no-preference) {
    :where([data-loading-text]) {
      display: inline-block;
      inline-size: fit-content;
      max-inline-size: 100%;
      background-image: linear-gradient(
        100deg,
        color-mix(in srgb, var(--dim) 72%, var(--paper)) 0%,
        color-mix(in srgb, var(--dim) 72%, var(--paper)) 38%,
        var(--ink) 50%,
        color-mix(in srgb, var(--dim) 72%, var(--paper)) 62%,
        color-mix(in srgb, var(--dim) 72%, var(--paper)) 100%
      );
      background-size: 260% 100%;
      background-position: 100% 0;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      animation: status-sheen 2200ms cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
    }
  }

  @keyframes monolith-shimmer {
    0%,
    38% {
      background-position: 100% 0;
    }
    100% {
      background-position: 0% 0;
    }
  }

  @keyframes monolith-breathe {
    50% {
      opacity: 0.65;
    }
  }

  @keyframes monolith-shutter-in {
    from {
      clip-path: inset(0 0 100% 0);
      opacity: 0;
    }
    to {
      clip-path: inset(0 0 0 0);
      opacity: 1;
    }
  }
  @keyframes monolith-shutter-out {
    from {
      clip-path: inset(0 0 0 0);
      opacity: 1;
    }
    to {
      clip-path: inset(0 0 100% 0);
      opacity: 0;
    }
  }

  :root:has(&)::view-transition-new(root) {
    animation: monolith-shutter-in var(--motion-enter) both;
  }
  :root:has(&)::view-transition-group(monolith-scrim),
  :root:has(&)::view-transition-group(monolith-sheet) {
    animation: none;
  }
  :root:has(&)::view-transition-group(monolith-scrim) {
    z-index: 1;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
  :root:has(&)::view-transition-group(monolith-sheet) {
    z-index: 2;
  }
  :root:has(&)::view-transition-new(monolith-scrim):only-child {
    animation: scrim-arrive var(--motion-enter) both;
  }
  :root:has(&)::view-transition-old(monolith-scrim):only-child {
    animation: scrim-leave var(--motion-exit) both;
  }
  :root:has(&)::view-transition-new(monolith-sheet):only-child {
    animation: monolith-shutter-in var(--motion-enter) both;
  }
  :root:has(&)::view-transition-old(monolith-sheet):only-child {
    animation: monolith-shutter-out var(--motion-exit) both;
  }

  :root:active-view-transition & :where(*, *::before, *::after) {
    transition: none !important;
  }
  @media (prefers-reduced-motion: reduce) {
    &,
    :where(*, *::before, *::after) {
      animation: none !important;
      transition: none !important;
    }
    :root:has(&) {
      --motion-enter: 0ms linear;
      --motion-exit: 0ms linear;
      --touch: 0ms;
      --door-in: 0ms;
      --door-out: 0ms;
      --sheet-in: 0ms;
      --sheet-out: 0ms;
      --stagger-step: 0ms;
      --index-in: 0ms;
      --index-out: 0ms;
    }
    :root:has(&)::view-transition-group(*),
    :root:has(&)::view-transition-old(*),
    :root:has(&)::view-transition-new(*) {
      animation: none !important;
    }
  }
`;
