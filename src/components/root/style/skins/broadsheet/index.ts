import { css } from "framework";

export default () => css`
  & {
    --glyph-alert: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3 2.5 20h19L12 3zM12 10v4M12 17.2v.3'/%3E%3C/svg%3E");
    --serif:
      "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia,
      serif;
    --sans:
      "Franklin Gothic Medium", "Arial Narrow", "Helvetica Neue", Arial,
      sans-serif;
    --heading: var(--serif);
    --mono:
      ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace;
    --type-title: 28px;
    --type-heading: 22px;
    --type-body: 16px;
    --type-small: 14px;
    --type-caption: 12px;
    --type-button: 14px;
    --type-mono: 13px;
    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 24px;
    --space-6: 32px;
    --space-7: 48px;
    --radius-xs: 0;
    --radius-s: 0;
    --radius: 0;
    --radius-l: 0;
    --radius-full: 9999px;
    --overlay: rgb(0 0 0 / 48%);
    --image-blend: multiply;
    --ring: 0 0 0 2px var(--surface), 0 0 0 4px var(--accent);
    --ease: cubic-bezier(0.2, 0, 0, 1);
    --ease-arrive: cubic-bezier(0.16, 1, 0.3, 1);
    --door-in: 180ms;
    --stagger-step: 28ms;
    --header: 80px;
    --control: 44px;
    --field: 44px;
    --footer: 60px;
    --content-width: 80rem;
    --gutter: clamp(16px, 3vw, 32px);
    --layer: var(--surface);
    --layer-border: var(--text);
    --popover-gap: 12px;
    --segment: 44px;
    --account-row: 44px;
    --shadow: 6px 6px 0 var(--text);
    /* Waiting content uses engraved hatching. */
    --placeholder: repeating-linear-gradient(
        -45deg,
        var(--surface-2) 0 5px,
        transparent 5px 10px
      )
      0 0 / 200% 100%;
    --interim-fill: var(--placeholder);
    --interim-border: color-mix(in srgb, var(--border) 22%, transparent);
    --interim-radius: 0;
    --bg: #f1ebdf;
    --surface: #f8f4ea;
    --surface-2: #e6decd;
    --surface-3: #e6decd;
    --surface-4: #e6decd;
    --plate: #ece4d4;
    --rating-track: #c9c0ae;
    --border: #1c1a17;
    --border-strong: #1c1a17;
    --border-tertiary: #1c1a17;
    --text: #1c1a17;
    --muted: #5d564b;
    --subtle: #5d564b;
    --link: #a3201a;
    --accent: #a3201a;
    --accent-hover: #7f1813;
    --accent-pressed: #7f1813;
    --accent-soft: #f0dcd2;
    --on-accent: #f8f4ea;
    --on-accent-hover: #f8f4ea;
    --danger: #a3201a;
    --danger-soft: #f0dcd2;
    --warn: #7a5600;
    --warn-soft: #efe2bd;
    --ok: #24502f;
    --ok-soft: #dce6d2;
    min-block-size: 100dvh;
    color-scheme: light;
    background: var(--bg);
    color: var(--text);
    font: 400 var(--type-body) / 1.5 var(--sans);
    letter-spacing: -0.05px;
  }
  :root:has(&) {
    color-scheme: light;
    background: #f1ebdf;
  }

  &[data-mode="dark"] {
    --bg: #191714;
    --surface: #231f1a;
    --surface-2: #2e2821;
    --surface-3: #383026;
    --surface-4: #42392e;
    --plate: #2e2821;
    --rating-track: #65594b;
    --border: #8d7e6a;
    --border-strong: #b6a58e;
    --border-tertiary: #65594b;
    --text: #f3ead9;
    --muted: #c6b8a2;
    --subtle: #b6a58e;
    --link: #ffa08e;
    --accent: #ff9a86;
    --accent-hover: #ffb29f;
    --accent-pressed: #ee806c;
    --accent-soft: #422923;
    --on-accent: #291714;
    --on-accent-hover: var(--on-accent);
    --danger: #ff9a86;
    --danger-soft: var(--accent-soft);
    --warn: #efc579;
    --warn-soft: #3e301b;
    --ok: #b2d49d;
    --ok-soft: #263520;
    --overlay: rgb(0 0 0 / 65%);
    --shadow: 6px 6px 0 #100e0b;
    --image-blend: normal;
    color-scheme: dark;
  }
  :root:has(&[data-mode="dark"]) {
    color-scheme: dark;
    background: #191714;
  }

  header > button[aria-label] > span[aria-hidden="true"] {
    display: none;
  }
  :where(h1, h2, h3) {
    font-family: var(--heading);
    font-weight: 600;
  }
  :where(h1) {
    font-size: var(--type-title);
    line-height: 1.2;
    letter-spacing: -0.6px;
  }
  :where(h2) {
    font-size: var(--type-heading);
    line-height: 1.25;
    letter-spacing: -0.4px;
  }
  :where(h3) {
    font-size: var(--type-heading);
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: -0.2px;
  }
  :where(code, kbd) {
    font: var(--type-mono) / 1.5 var(--mono);
  }
  :where(small) {
    color: var(--subtle);
    font-size: var(--type-caption);
  }
  :where(a) {
    color: var(--link);
    text-underline-offset: 3px;
  }
  :where(button) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    min-block-size: 44px;
    padding: var(--space-2) 14px;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: var(--text);
    font: 500 var(--type-button) / 1.2 var(--sans);
    cursor: pointer;
    &:hover {
      background: var(--surface-2);
    }
    &:disabled {
      cursor: default;
    }
  }
  :where(
    input:not([type="checkbox"], [type="radio"], [type="range"]),
    select,
    textarea
  ) {
    min-inline-size: 0;
    min-block-size: 44px;
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-s);
    background: var(--surface);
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
  :is(input, select, textarea)[aria-invalid="true"] {
    border-color: var(--danger);
  }
  :where(fieldset) {
    min-inline-size: 0;
    border: 0;
  }
  :where(legend) {
    color: var(--muted);
    font-weight: 500;
  }
  :where(table) {
    inline-size: 100%;
    border-collapse: collapse;
    color: var(--text);
    font-size: var(--type-small);
    font-variant-numeric: tabular-nums;
  }
  :where(th, td) {
    padding: var(--space-2) var(--space-3);
    border-block-end: 1px solid var(--border);
    text-align: start;
  }
  :where(thead) {
    background: var(--surface);
  }
  :where(dialog, [role="dialog"], [role="alertdialog"], [popover]) {
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    background: var(--surface-3);
    color: var(--text);
    font: 400 var(--type-body) / 1.5 var(--sans);
  }
  :where([popover]) {
    position: fixed;
    max-inline-size: calc(100vw - var(--space-5));
    max-block-size: calc(100dvh - var(--space-6));
    margin: 0;
    padding: var(--space-4);
    overflow: auto;
  }
  :where(dialog)::backdrop {
    background: var(--overlay);
  }
  :where(button, input, select, textarea)[data-pending],
  :where(button)[data-disabled],
  :where(button, input, select, textarea):disabled {
    opacity: 1;
  }

  /* Portal focus guards keep the document color of their original body container. */
  > [data-focus-scope-start],
  > [data-focus-scope-end] {
    color: CanvasText;
  }

  :focus {
    outline: none;
  }
  [data-focus-visible],
  :focus-visible {
    box-shadow: var(--ring);
  }
  .react-aria-Link {
    color: var(--link);
    text-decoration: none;
    border-radius: var(--radius-xs);
    cursor: pointer;
    &[data-hovered] {
      text-decoration: underline;
    }
  }
  .react-aria-Button,
  :where(menu, footer, nav) .react-aria-Link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    min-block-size: 44px;
    padding: var(--space-2) 14px;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: var(--text);
    font: 500 var(--type-button) / 1.2 var(--sans);
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;

    &[data-hovered],
    &:not([data-rac]):hover:not([data-disabled]),
    &[data-pressed],
    &:not([data-rac]):active:not([data-disabled]) {
      transition:
        background 120ms var(--ease),
        color 120ms var(--ease),
        border-color 120ms var(--ease),
        transform 120ms var(--ease);
    }

    /* A paging link is a plain anchor (it keeps the focus when it is disabled): it has no react-aria
     states, so the pointer's own stand in for them. */
    &[data-hovered],
    &:not([data-rac]):hover:not([data-disabled]) {
      background: var(--surface-2);
      text-decoration: none;
    }
    &[data-pressed],
    &:not([data-rac]):active:not([data-disabled]) {
      transform: scale(0.98);
    }
    &[data-disabled],
    &[data-pending] {
      opacity: 1;
      cursor: default;
    }
  }
  :where(
    footer > :last-child:not([form]),
    [role] > menu > li:last-child:not(:only-child) > *
  ):is(.react-aria-Button, .react-aria-Link) {
    border-color: var(--border-strong);
    background: var(--accent);
    color: var(--on-accent);
    &[data-hovered] {
      background: var(--accent-hover);
      color: var(--on-accent-hover);
    }
  }

  button[type="submit"],
  button[aria-pressed="true"]:not(:has(> img)) {
    background: var(--accent);
    color: var(--on-accent);
    &:hover,
    &[data-hovered] {
      background: var(--accent-hover);
      color: var(--on-accent-hover);
    }
    &:active {
      background: var(--accent-pressed);
      color: var(--on-accent);
    }
  }

  [role="alert"] {
    --glyph: var(--glyph-alert);
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: var(--space-3);
    row-gap: var(--space-3);
    align-items: start;
    padding: var(--space-3) var(--space-4);
    font-size: var(--type-small);
    border-radius: var(--radius-s);
    background: var(--warn-soft);
    color: var(--warn);
    &::before {
      content: "";
      grid-row: span 2;
      inline-size: 1.1rem;
      block-size: 1.1rem;
      margin-block-start: 0.15em;
      background: currentColor;
      mask: var(--glyph) center / contain no-repeat;
      -webkit-mask: var(--glyph) center / contain no-repeat;
    }
    :is(button, input, select, textarea) {
      border-color: var(--subtle);
    }
    > :not(link, meta) {
      grid-column: 2;
    }
    > menu {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
    }
    &:has(
      > [itemprop="actionStatus"][href="https://schema.org/FailedActionStatus"]
    ) {
      background: var(--danger-soft);
      color: var(--danger);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }

  @media (forced-colors: active) {
    *::before,
    *::after {
      forced-color-adjust: none;
    }
  }

  :where(h1, h2, h3) {
    font-family: var(--serif);
  }
  :where(code, kbd, time) {
    font-family: var(--mono);
  }
  button,
  .react-aria-Button,
  :where(menu, footer, nav) .react-aria-Link {
    min-block-size: 44px;
    border: 1.5px solid var(--text);
    border-radius: 0;
    background: transparent;
    color: var(--text);
    font-family: var(--sans);
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    &[data-hovered],
    &:not([data-rac]):hover:not([data-disabled]) {
      background: var(--text);
      color: var(--surface);
    }
  }
  .react-aria-Link {
    color: var(--text);
    text-decoration: underline;
    text-underline-offset: 3px;
    &[data-hovered],
    &:not([data-rac]):hover:not([data-disabled]) {
      color: var(--accent);
    }
  }
  :where(
    input:not([type="checkbox"], [type="radio"], [type="range"]),
    select,
    textarea,
    fieldset,
    table,
    dialog,
    [role="dialog"],
    [popover]
  ) {
    border-radius: 0;
    font-family: var(--serif);
  }
  [popover] {
    border: 2px solid var(--text);
    background: var(--surface);
    box-shadow: var(--shadow);
  }
  [role="alert"] {
    border: 1px solid currentColor;
    border-inline-start-width: 6px;
    border-radius: 0;
    background: var(--surface);
    font-style: italic;
  }
  :where(
    :is(section, article, div)[aria-busy="true"] > ul[aria-hidden="true"]
  ) {
    display: grid;
    gap: 10px;
    margin: 0;
    padding: 12px 16px 16px;
    list-style: none;
    > li {
      display: block;
      block-size: 32px;
      border: 1px solid var(--interim-border);
      background: var(--interim-fill);
    }
  }
`;
