import { css } from "framework";

export default () => css`
  & {
    --bg: #f4f1eb;
    --surface: #fbf9f5;
    --surface-2: #eae5dc;
    --surface-3: #e0d9cd;
    --surface-4: #d5cdbf;
    --plate: #efeae0;
    --text: #141210;
    --muted: #665f55;
    --subtle: var(--muted);
    --border: rgb(20 18 16 / 12%);
    --border-strong: rgb(20 18 16 / 28%);
    --border-tertiary: var(--border);
    --border-control: var(--border-strong);
    --accent: #a93714;
    --accent-hover: #8f2d0f;
    --accent-pressed: #76240a;
    --accent-soft: rgb(196 69 28 / 10%);
    --link: var(--accent);
    --on-accent: #fbf9f5;
    --on-accent-hover: var(--on-accent);
    --danger: #b82520;
    --danger-soft: #f8e5e3;
    --warn: #945608;
    --warn-soft: #f6ebd9;
    --ok: #1f6b45;
    --ok-soft: #e2f0e8;
    --overlay: rgb(20 18 16 / 36%);
    --scrim-filter: blur(10px);
    --shadow:
      0 1px 2px rgb(20 18 16 / 6%), 0 18px 44px -12px rgb(20 18 16 / 18%);
    --lift-small:
      0 1px 2px rgb(20 18 16 / 6%), 0 10px 26px -8px rgb(20 18 16 / 14%);
    --shadow-card: 0 1px 2px rgb(20 18 16 / 6%);

    --paper: var(--bg);
    --paper-2: var(--surface-2);
    --paper-3: var(--surface-3);
    --sheet: var(--surface);
    --ink: var(--text);
    --dim: var(--muted);
    --line: var(--border-strong);
    --pencil: var(--border);
    --spot: var(--accent);
    --scrim: var(--overlay);
    --lift: var(--shadow);
    --shadow-ink: transparent;
    --layer: var(--surface);
    --layer-border: var(--border-strong);
    --field-surface: var(--surface);
    --selected: var(--accent);
    --placeholder: color-mix(in srgb, var(--surface-2) 72%, var(--surface));
    --interim-fill: var(--placeholder);
    --interim-sheen: color-mix(in srgb, var(--surface) 86%, var(--surface-2));
    --interim-border: transparent;
    --interim-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--surface) 75%, transparent),
      0 1px 2px rgb(20 18 16 / 4%);
    --interim-gradient: linear-gradient(
      105deg,
      var(--interim-fill) 0%,
      var(--interim-fill) 36%,
      var(--interim-sheen) 50%,
      var(--interim-fill) 64%,
      var(--interim-fill) 100%
    );
    --interim-radius: var(--radius-s);
    --rating-track: var(--surface-4);
    --image-blend: multiply;
    --chevron: none;
    --hatch: var(--surface-2);
    --map-filter: none;
    --ring: 0 0 0 3px var(--accent-soft);

    --heading: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
    --sans:
      "Inter Variable", "Inter Fallback", ui-sans-serif, system-ui, sans-serif;
    --mono:
      "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    --type-page: clamp(32px, 4.4vw, 52px);
    --type-display: var(--type-page);
    --type-title: 26px;
    --type-heading: 21px;
    --type-panel: 22px;
    --type-text: 13.5px;
    --type-body: var(--type-text);
    --type-small: 12px;
    --type-caption: 11px;
    --type-button: 13px;
    --type-mono: 11px;
    --type-value: 30px;
    --lh: 21px;
    --weight-panel: 400;
    --tracking-panel: -0.02em;

    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 24px;
    --space-6: 32px;
    --space-7: 48px;
    --radius-xs: 1px;
    --radius-s: 2px;
    --radius: 2px;
    --radius-l: 3px;
    --radius-full: 9999px;
    --control: 44px;
    --field: 44px;
    --header: 64px;
    --footer: 48px;
    --lab-bottom: calc(var(--footer) + 32px + env(safe-area-inset-bottom));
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
    --bg: #0e0d0c;
    --surface: #171513;
    --surface-2: #211e1b;
    --surface-3: #2b2723;
    --surface-4: #35302b;
    --plate: #1d1a17;
    --text: #f2ede6;
    --muted: #948b7e;
    --border: rgb(242 237 230 / 11%);
    --border-strong: rgb(242 237 230 / 26%);
    --accent: #e86235;
    --accent-hover: #f2764c;
    --accent-pressed: #c94d23;
    --accent-soft: rgb(232 98 53 / 15%);
    --on-accent: #141210;
    --danger: #f2746d;
    --danger-soft: rgb(242 116 109 / 14%);
    --warn: #eab15e;
    --warn-soft: rgb(234 177 94 / 14%);
    --ok: #65c896;
    --ok-soft: rgb(101 200 150 / 14%);
    --overlay: rgb(6 5 4 / 64%);
    --shadow: 0 1px 2px rgb(0 0 0 / 32%), 0 24px 56px -12px rgb(0 0 0 / 68%);
    --lift-small: 0 1px 2px rgb(0 0 0 / 28%), 0 12px 32px -8px rgb(0 0 0 / 54%);
    --shadow-card: 0 1px 2px rgb(0 0 0 / 28%);
    --image-blend: normal;
    --map-filter: brightness(0.76) contrast(1.08) saturate(0.8);
    --placeholder: color-mix(in srgb, var(--surface-2) 82%, var(--surface));
    --interim-sheen: color-mix(in srgb, var(--surface-3) 76%, var(--text) 8%);
    --interim-shadow:
      inset 0 1px 0 rgb(242 237 230 / 6%), 0 1px 2px rgb(0 0 0 / 22%);
    color-scheme: dark;
  }

  :root:has(&) {
    --ease: var(--ease-arrive);
    --ease-arrive: cubic-bezier(0.16, 1, 0.3, 1);
    --ease-leave: cubic-bezier(0.32, 0, 0.67, 0);
    --ease-move: cubic-bezier(0.65, 0, 0.35, 1);
    --touch: 45ms;
    --door-in: 240ms;
    --door-out: 540ms;
    --sheet-in: 280ms;
    --sheet-out: 600ms;
    --stagger-step: 38ms;
    --ambient: 2200ms;
    --index-in: 140ms;
    --index-out: 340ms;
    color-scheme: light;
    background: #f4f1eb;
  }
  :root:has(&[data-mode="dark"]) {
    color-scheme: dark;
    background: #0e0d0c;
  }

  @media (pointer: fine) {
    & {
      --control: 34px;
      --field: 38px;
      --header: 72px;
      --footer: 44px;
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
    font-weight: 400;
    overflow-wrap: anywhere;
  }
  :where(h1, h2) {
    font-size: var(--type-page);
    line-height: 1.02;
    letter-spacing: -0.035em;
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
    padding: 4px 11px;
    border: 1px solid var(--border-control);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: var(--text);
    font: 550 var(--type-button) / 1.2 var(--sans);
    text-decoration: none;
    cursor: pointer;
    transition:
      background-color var(--touch) var(--ease),
      border-color var(--touch) var(--ease);
  }
  :where(button, .react-aria-Button):is(:hover, [data-hovered]) {
    background-color: var(--surface-2);
  }
  :where(
    button[type="submit"],
    .react-aria-Link:has(> [itemtype="https://schema.org/CreateAction"])
  ) {
    border-color: transparent;
    background: var(--accent);
    color: var(--on-accent);
  }
  :where(
    button[type="submit"],
    .react-aria-Link:has(> [itemtype="https://schema.org/CreateAction"])
  ):is(:hover, [data-hovered]) {
    background: var(--accent-hover);
    color: var(--on-accent-hover);
  }
  :where(button, .react-aria-Button):is(:active, [data-pressed]) {
    background: var(--surface-3);
  }
  :where(button[type="submit"]):is(:active, [data-pressed]) {
    background: var(--accent-pressed);
    color: var(--on-accent);
  }
  :where(button, .react-aria-Button):is(:disabled, [data-disabled]) {
    background: var(--surface-2);
    color: var(--muted);
    cursor: default;
  }
  :where(button, .react-aria-Button):is([data-pending], [aria-busy="true"]):not(
      [data-tour-open="true"]
    ) {
    cursor: progress;
    background-color: var(--surface-2);
    border-color: var(--line);
    color: var(--ink);
    animation: stone-breathe var(--ambient) var(--ease-move) infinite;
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
    border-radius: var(--radius-s);
    background: var(--field-surface);
    color: var(--text);
    font: 400 var(--type-body) / var(--lh) var(--sans);
    letter-spacing: normal;
    text-transform: none;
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
    font-size: 11px;
    letter-spacing: 0.08em;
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
    outline: 2px solid var(--link);
    outline-offset: 1px;
    box-shadow: var(--ring);
  }

  :where(kbd) {
    display: inline-block;
    min-inline-size: 20px;
    padding: 1px 6px;
    border: 1px solid var(--border);
    border-radius: var(--radius-xs);
    background: var(--surface-2);
    color: var(--subtle);
    font: 500 11px / 16px var(--mono);
    text-align: center;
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
    border-radius: var(--radius-l);
    background: var(--layer);
    color: var(--text);
    font: inherit;
    box-shadow: var(--shadow);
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
    clip-path: inset(0 0 12% 0);
    translate: 0 10px;
    opacity: 0;
    transition:
      clip-path var(--aperture-time) var(--aperture-ease),
      translate var(--aperture-time) var(--aperture-ease),
      opacity var(--aperture-time) var(--aperture-ease),
      display var(--aperture-time) allow-discrete,
      overlay var(--aperture-time) allow-discrete;
    &:popover-open {
      --aperture-time: var(--sheet-in);
      --aperture-ease: var(--ease-arrive);
      clip-path: inset(0);
      translate: none;
      opacity: 1;
      @starting-style {
        clip-path: inset(0 0 12% 0);
        translate: 0 10px;
        opacity: 0;
      }
    }
  }
  :where([role="alert"], [role="note"]) {
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius);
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
      border: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
      border-radius: var(--radius);
      background: var(--interim-gradient);
      background-size: 260% 100%;
      background-position: 100% 0;
      box-shadow: var(--interim-shadow);
      animation: stone-shimmer 2200ms cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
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

  @keyframes stone-shimmer {
    0%,
    38% {
      background-position: 100% 0;
    }
    100% {
      background-position: 0% 0;
    }
  }

  @keyframes stone-breathe {
    50% {
      opacity: 0.65;
    }
  }

  @keyframes atelier-aperture-in {
    from {
      clip-path: inset(0 0 12% 0);
      translate: 0 10px;
      opacity: 0;
    }
  }
  @keyframes atelier-aperture-out {
    to {
      clip-path: inset(0 0 12% 0);
      translate: 0 10px;
      opacity: 0;
    }
  }
  :root:has(&)::view-transition-group(atelier-scrim),
  :root:has(&)::view-transition-group(atelier-sheet) {
    animation: none;
  }
  :root:has(&)::view-transition-group(atelier-scrim) {
    z-index: 1;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
  :root:has(&)::view-transition-group(atelier-sheet) {
    z-index: 2;
  }
  :root:has(&)::view-transition-new(atelier-scrim):only-child {
    animation: scrim-arrive var(--sheet-in) var(--ease-arrive) both;
  }
  :root:has(&)::view-transition-old(atelier-scrim):only-child {
    animation: scrim-leave var(--sheet-out) var(--ease-leave) both;
  }
  :root:has(&)::view-transition-new(atelier-sheet):only-child {
    animation: atelier-aperture-in var(--sheet-in) var(--ease-arrive) both;
  }
  :root:has(&)::view-transition-old(atelier-sheet):only-child {
    animation: atelier-aperture-out var(--sheet-out) var(--ease-leave) both;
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
      --touch: 0ms;
      --door-in: 0ms;
      --door-out: 0ms;
      --sheet-in: 0ms;
      --sheet-out: 0ms;
      --stagger-step: 0ms;
      --index-in: 0ms;
      --index-out: 0ms;
    }
  }
`;
