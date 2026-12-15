import { css } from "framework";

export default () => css`
  & {
    --bg: #f8fafc;
    --surface: #ffffff;
    --surface-2: #f1f5f9;
    --surface-3: #e8eef5;
    --surface-4: #e2e8f0;
    --border: rgb(15 23 42 / 10%);
    --border-strong: rgb(15 23 42 / 18%);
    --border-tertiary: var(--border);
    --border-control: var(--border-strong);
    --text: #0f172a;
    --muted: #526179;
    --subtle: #526179;
    --accent: #4f46e5;
    --accent-hover: #4338ca;
    --accent-pressed: #3730a3;
    --accent-soft: #eef2ff;
    --link: #4338ca;
    --on-accent: #ffffff;
    --on-accent-hover: var(--on-accent);
    --ok: #047857;
    --ok-soft: #ecfdf5;
    --warn: #92400e;
    --warn-soft: #fffbeb;
    --danger: #be123c;
    --danger-soft: #fff1f2;
    --shadow: 0 1px 2px rgb(15 23 42 / 5%), 0 8px 24px rgb(15 23 42 / 8%);
    --shadow-card: 0 1px 2px rgb(15 23 42 / 5%);
    --overlay: rgb(15 23 42 / 38%);
    --scrim-filter: blur(4px);
    --ring: 0 0 0 3px rgb(79 70 229 / 22%);

    --layer: var(--surface);
    --layer-border: var(--border-strong);
    --field-surface: var(--surface);
    --selected: var(--accent);
    --placeholder: color-mix(in srgb, var(--surface-2) 64%, var(--surface-3));
    --interim-fill: var(--placeholder);
    --interim-sheen: color-mix(in srgb, var(--surface) 88%, var(--surface-2));
    --interim-border: transparent;
    --interim-shadow:
      inset 0 1px 0 rgb(255 255 255 / 72%), 0 1px 2px rgb(15 23 42 / 4%);
    --interim-gradient: linear-gradient(
      105deg,
      var(--interim-fill) 0%,
      var(--interim-fill) 36%,
      var(--interim-sheen) 50%,
      var(--interim-fill) 64%,
      var(--interim-fill) 100%
    );
    --interim-radius: var(--radius-s);
    --plate: #f1f5f9;
    --rating-track: var(--surface-4);
    --image-blend: multiply;
    --map-filter: none;

    /* Tokens used by shared styles and by components using the default skin. */
    --paper: var(--bg);
    --paper-2: var(--surface-2);
    --paper-3: var(--surface-4);
    --sheet: var(--surface);
    --ink: var(--text);
    --dim: var(--subtle);
    --line: var(--border);
    --pencil: var(--border);
    --spot: var(--accent);
    --scrim: var(--overlay);
    --lift: var(--shadow);
    --lift-small: var(--shadow);
    --shadow-ink: transparent;

    --sans:
      "Inter Variable", "Inter Fallback", ui-sans-serif, system-ui, sans-serif;
    --heading: var(--sans);
    --mono: ui-monospace, "SFMono-Regular", Consolas, monospace;
    --type-page: clamp(26px, 3vw, 36px);
    --type-display: 26px;
    --type-title: 24px;
    --type-heading: 18px;
    --type-panel: 16px;
    --type-text: 14px;
    --type-body: var(--type-text);
    --type-small: 13px;
    --type-caption: 12px;
    --type-button: 13px;
    --type-mono: 12px;
    --type-value: 24px;
    --lh: 21px;
    --weight-panel: 650;
    --tracking-panel: -0.02em;

    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 24px;
    --space-6: 32px;
    --space-7: 48px;
    --radius-xs: 4px;
    --radius-s: 6px;
    --radius: 8px;
    --radius-l: 12px;
    --radius-full: 9999px;
    --control: 34px;
    --field: 36px;
    --header: 60px;
    --footer: 48px;
    --segment: 34px;
    --account-row: 44px;
    --content-width: 90rem;
    --gutter: clamp(14px, 3vw, 40px);
    --popover-gap: 8px;
    --ease: var(--ease-arrive);
    --ease-arrive: cubic-bezier(0.16, 1, 0.3, 1);
    --ease-leave: cubic-bezier(0.32, 0, 0.67, 0);
    --ambient: 2200ms;
    --touch: 100ms;
    --door-in: 180ms;
    --door-out: 360ms;
    --stagger-step: 16ms;

    min-block-size: 100dvh;
    color-scheme: light;
    background: var(--bg);
    color: var(--text);
    font: 400 var(--type-body) / var(--lh) var(--sans);
    font-optical-sizing: auto;
  }

  &[data-mode="dark"] {
    --bg: #0b0f17;
    --surface: #111827;
    --surface-2: #1b2535;
    --surface-3: #1e293b;
    --surface-4: #29364b;
    --border: rgb(148 163 184 / 16%);
    --border-strong: rgb(148 163 184 / 35%);
    --text: #f8fafc;
    --muted: #94a3b8;
    --subtle: #a4b2c7;
    --accent: #818cf8;
    --accent-hover: #a5b4fc;
    --accent-pressed: #c7d2fe;
    --accent-soft: #25264d;
    --link: #a5b4fc;
    --on-accent: #070a14;
    --ok: #6ee7b7;
    --ok-soft: #10332a;
    --warn: #fcd34d;
    --warn-soft: #392b14;
    --danger: #fda4af;
    --danger-soft: #3c202b;
    --shadow: 0 2px 6px rgb(0 0 0 / 32%), 0 16px 40px rgb(0 0 0 / 42%);
    --shadow-card: 0 1px 2px rgb(0 0 0 / 25%);
    --overlay: rgb(3 6 13 / 68%);
    --ring: 0 0 0 3px rgb(129 140 248 / 32%);
    --map-filter: brightness(0.82) saturate(0.85);
    --placeholder: color-mix(in srgb, var(--surface-2) 76%, var(--surface));
    --interim-sheen: color-mix(in srgb, var(--surface-4) 72%, var(--text) 9%);
    --interim-shadow:
      inset 0 1px 0 rgb(248 250 252 / 6%), 0 1px 2px rgb(0 0 0 / 24%);
    color-scheme: dark;
  }

  :root:has(&) {
    color-scheme: light;
    background: #f8fafc;
  }
  :root:has(&[data-mode="dark"]) {
    color-scheme: dark;
    background: #0b0f17;
  }

  [class~="components/app/components/palette"]:is(button) kbd {
    inline-size: auto !important;
  }
  @media (width < 64rem) {
    [class~="components/app/components/palette"]:is(button)
      > span[aria-hidden="true"] {
      display: none;
    }
  }

  @media (pointer: coarse) {
    & {
      --control: 44px;
      --field: 44px;
      --segment: 44px;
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
    font-weight: 650;
    line-height: 1.2;
    letter-spacing: -0.025em;
    overflow-wrap: anywhere;
  }
  :where(h1, h2) {
    font-size: var(--type-title);
  }
  :where(h3) {
    font-size: var(--type-heading);
  }
  :where(main > * > header h2, main > * > h2) {
    font-size: var(--type-page);
    letter-spacing: -0.045em;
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
  :where(button, .react-aria-Button):is(:disabled, [data-disabled]) {
    background: var(--surface-2);
    color: var(--muted);
    cursor: default;
  }
  :where(button, .react-aria-Button):is([data-pending], [aria-busy="true"]):not(
      [data-tour-open="true"]
    ) {
    cursor: progress;
    background: var(--surface-2);
    border-color: var(--line);
    color: var(--ink);
    animation: saas-breathe 2200ms ease-in-out infinite;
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
    font: inherit;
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
    font-size: var(--type-caption);
    font-weight: 550;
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
    border-radius: var(--radius-full);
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
      border: 1px solid color-mix(in srgb, var(--border) 65%, transparent);
      border-radius: var(--radius);
      background: var(--interim-gradient);
      background-size: 260% 100%;
      background-position: 100% 0;
      box-shadow: var(--interim-shadow);
      animation: saas-shimmer 2200ms cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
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

  @keyframes saas-shimmer {
    0%,
    38% {
      background-position: 100% 0;
    }
    100% {
      background-position: 0% 0;
    }
  }
  @keyframes saas-breathe {
    50% {
      background-color: var(--surface-3);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    & {
      --touch: 0ms;
      --door-in: 0ms;
      --door-out: 0ms;
      --stagger-step: 0ms;
    }
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
