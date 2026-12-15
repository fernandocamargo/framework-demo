import { css } from "framework";

/* The stock card. One paper stock for each route, ink lines, square edges. Orange hatching means one thing:
   the machine is at work. Motion has two clocks: a hand's (touch, doors) and the paper's (ambient). */
export default () => css`
  & {
    --hue: 92;
    --paper: oklch(0.962 0.026 var(--hue));
    --paper-2: oklch(0.936 0.032 var(--hue));
    --paper-3: oklch(0.905 0.038 var(--hue));
    --sheet: oklch(0.993 0.006 var(--hue));
    --plate: oklch(0.958 0.015 var(--hue));
    --ink: oklch(0.18 0.012 var(--hue));
    --dim: oklch(0.44 0.022 var(--hue));
    --line: var(--ink);
    --pencil: color-mix(in oklch, var(--ink) 16%, transparent);
    --spot: #ff5a00;
    --scrim: color-mix(in oklch, var(--paper) 78%, transparent);
    --shadow-ink: var(--ink);
    --lift: 6px 6px 0 var(--shadow-ink);
    --lift-small: 4px 4px 0 var(--shadow-ink);
    --hatch: repeating-linear-gradient(
      -45deg,
      var(--spot) 0 1.5px,
      transparent 1.5px 7px
    );
    --chevron: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='%23161512' stroke-width='1.5'%3E%3Cpath d='m2 4 4 4 4-4'/%3E%3C/svg%3E");
    --glyph-alert: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linejoin='miter'%3E%3Cpath d='M12 3 2.5 20h19L12 3zM12 10v4M12 17.2v.3'/%3E%3C/svg%3E");
    --danger: #b3261e;
    --danger-soft: oklch(0.93 0.04 28);
    --warn: #8a4b00;
    --warn-soft: oklch(0.93 0.05 80);
    --ok: #176b2f;
    --ok-soft: oklch(0.93 0.04 150);

    --sans:
      "Inter Variable", "Inter Fallback", ui-sans-serif, system-ui, sans-serif;
    --heading: var(--sans);
    --mono:
      "IBM Plex Mono", ui-monospace, "SF Mono", "SFMono-Regular", Menlo,
      Consolas, monospace;
    --type-display: 28px;
    --type-page: 40px;
    --type-panel: 14px;
    --weight-panel: 700;
    --tracking-panel: -0.01em;
    --scrim-filter: blur(3px);
    --map-filter: none;
    --type-text: 14px;
    --type-caption: 12px;
    --lh: 22px;

    --ease-arrive: cubic-bezier(0.16, 1, 0.3, 1);
    --ease-leave: cubic-bezier(0.32, 0, 0.67, 0);
    --ease-move: cubic-bezier(0.65, 0, 0.35, 1);
    --touch: 80ms;
    --door-in: 180ms;
    --door-out: 360ms;
    --sheet-in: 260ms;
    --sheet-out: 520ms;
    --stagger-step: 28ms;
    --ambient: 650ms;

    --control: 44px;
    --field: 44px;
    --header: 56px;
    --footer: 52px;
    --segment: 44px;
    --account-row: 44px;
    --content-width: 72rem;
    --gutter: clamp(16px, 2.4vw, 28px);

    /* The names that the pages outside this pass read. */
    --bg: var(--paper);
    --surface: var(--paper);
    --surface-2: var(--paper-2);
    --surface-3: var(--paper-2);
    --surface-4: var(--paper-3);
    --border: var(--pencil);
    --border-strong: var(--line);
    --border-tertiary: var(--line);
    --border-control: var(--line);
    --text: var(--ink);
    --muted: var(--dim);
    --subtle: var(--dim);
    --link: var(--ink);
    --accent: var(--ink);
    --accent-hover: var(--sheet);
    --accent-pressed: var(--paper-3);
    --on-accent: var(--sheet);
    --on-accent-hover: var(--ink);
    --layer: var(--sheet);
    --layer-border: var(--line);
    --field-surface: var(--sheet);
    --selected: var(--ink);
    --overlay: var(--scrim);
    --shadow: var(--lift);
    --placeholder: color-mix(in srgb, var(--paper-2) 68%, var(--sheet));
    --interim-fill: var(--placeholder);
    --interim-sheen: color-mix(in srgb, var(--sheet) 82%, var(--paper-2));
    --interim-border: transparent;
    --interim-shadow: inset 0 0 0 1px
      color-mix(in srgb, var(--line) 12%, transparent);
    --interim-gradient: linear-gradient(
      105deg,
      var(--interim-fill) 0%,
      var(--interim-fill) 36%,
      var(--interim-sheen) 50%,
      var(--interim-fill) 64%,
      var(--interim-fill) 100%
    );
    --interim-radius: 0;
    --ring: 0 0 0 2px var(--paper), 0 0 0 4px var(--ink);
    --ease: var(--ease-arrive);
    --type-title: var(--type-display);
    --type-heading: 16px;
    --type-body: var(--type-text);
    --type-small: var(--type-text);
    --type-value: 20px;
    --type-button: 13px;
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

    min-block-size: 100dvh;
    color-scheme: light;
    background: var(--paper);
    color: var(--ink);
    font: 400 var(--type-text) / var(--lh) var(--sans);
    font-optical-sizing: auto;
    -webkit-font-smoothing: antialiased;
  }
  &[data-mode="dark"] {
    --paper: oklch(0.165 0.018 var(--hue));
    --paper-2: oklch(0.235 0.022 var(--hue));
    --paper-3: oklch(0.285 0.026 var(--hue));
    --sheet: oklch(0.205 0.02 var(--hue));
    --plate: oklch(0.84 0.014 var(--hue));
    --ink: oklch(0.93 0.018 var(--hue));
    --dim: oklch(0.74 0.022 var(--hue));
    --line: oklch(0.62 0.02 var(--hue));
    --shadow-ink: oklch(0.07 0.01 var(--hue));
    --chevron: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='%23d8d4c8' stroke-width='1.5'%3E%3Cpath d='m2 4 4 4 4-4'/%3E%3C/svg%3E");
    --danger: #ff8f8f;
    --danger-soft: oklch(0.27 0.05 28);
    --warn: #ffc27a;
    --warn-soft: oklch(0.27 0.045 80);
    --ok: #8bd89a;
    --ok-soft: oklch(0.27 0.04 150);
    --map-filter: brightness(0.78) contrast(1.08) saturate(0.85);
    --placeholder: color-mix(in srgb, var(--paper-2) 76%, var(--sheet));
    --interim-sheen: color-mix(in srgb, var(--paper-3) 68%, var(--ink) 10%);
    --interim-shadow: inset 0 0 0 1px
      color-mix(in srgb, var(--line) 14%, transparent);
    color-scheme: dark;
  }
  /* Each route is printed on its own stock. The stocks share one lightness and one chroma. */
  &:has(nav > a[aria-current="page"][href$="/report"]),
  &[data-route="/report"] {
    --hue: 62;
  }
  &:has(nav > a[aria-current="page"][href$="/observatory"]),
  &[data-route="/observatory"] {
    --hue: 232;
  }
  &:has(nav > a[aria-current="page"][href$="/stock"]),
  &[data-route="/stock"] {
    --hue: 158;
  }
  &:has(nav > a[aria-current="page"][href$="/orders"]),
  &[data-route="/orders"] {
    --hue: 304;
  }
  /* An unmatched address can still have an active navigation prefix. */
  &&&:has([class~="components/app/routes/*"]) {
    --hue: 92;
  }
  /* Paint the document canvas to match the active skin and route paper stock so overscroll never flashes white. */
  :root:has(&) {
    --root-hue: 92;
    color-scheme: light;
    background: oklch(0.962 0.026 var(--root-hue));
  }
  :root:has(& nav > a[aria-current="page"][href$="/report"]) {
    --root-hue: 62;
  }
  :root:has(& nav > a[aria-current="page"][href$="/observatory"]) {
    --root-hue: 232;
  }
  :root:has(& nav > a[aria-current="page"][href$="/stock"]) {
    --root-hue: 158;
  }
  :root:has(& nav > a[aria-current="page"][href$="/orders"]) {
    --root-hue: 304;
  }
  :root:has(&[data-route="/report"]) {
    --root-hue: 62;
  }
  :root:has(&[data-route="/observatory"]) {
    --root-hue: 232;
  }
  :root:has(&[data-route="/stock"]) {
    --root-hue: 158;
  }
  :root:has(&[data-route="/orders"]) {
    --root-hue: 304;
  }
  :root:has(& [class~="components/app/routes/*"]) {
    --root-hue: 92;
  }
  :root:has(&[data-mode="dark"]) {
    color-scheme: dark;
    background: oklch(0.165 0.018 var(--root-hue));
  }
  @media (pointer: fine) {
    & {
      --control: 32px;
      --field: 36px;
      --header: 48px;
      --footer: 40px;
      --segment: 28px;
      --account-row: 36px;
    }
  }
  @media (width < 48rem) {
    & {
      --type-display: 24px;
      --type-page: 32px;
    }
  }

  :where(h1, h2, h3, h4, h5, h6, figcaption) {
    text-wrap: balance;
  }
  :where(p) {
    text-wrap: pretty;
  }
  :where(h1, h2, h3) {
    font-family: var(--heading);
    font-weight: 700;
  }
  :where(h1, h2) {
    font-size: var(--type-display);
    line-height: 1.1;
    letter-spacing: -0.04em;
  }
  :where(h3) {
    font-size: var(--type-text);
    line-height: var(--lh);
    letter-spacing: -0.005em;
  }
  /* Figures are set in the ledger's face: fixed width, so columns of them align. */
  :where(data, time, kbd, code, samp, output) {
    font-family: var(--mono);
    font-size: 0.93em;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.01em;
  }
  :where(small) {
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
  }
  :where(time) {
    color: var(--dim);
  }
  :where(kbd) {
    display: inline-block;
    min-inline-size: 20px;
    padding: 0 5px;
    border: 1px solid var(--pencil);
    color: var(--dim);
    font-size: 11px;
    line-height: 18px;
    text-align: center;
    white-space: nowrap;
  }
  :where(a) {
    color: var(--ink);
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
    transition:
      background-color var(--touch) linear,
      color var(--touch) linear;
  }
  :where(a):is(:hover, [data-hovered]) {
    background: var(--ink);
    color: var(--sheet);
    text-decoration-color: transparent;
  }

  :where(button, .react-aria-Button),
  :where(menu, footer, nav) :where(.react-aria-Link) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-block-size: var(--control);
    padding: 0 14px;
    border: 1px solid var(--line);
    border-radius: 0;
    background: var(--sheet);
    color: var(--ink);
    font: 600 13px / 1 var(--sans);
    letter-spacing: 0;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background-color var(--touch) linear,
      color var(--touch) linear,
      border-color var(--touch) linear,
      translate var(--touch) var(--ease-arrive);
  }
  :where(button):hover,
  :where(.react-aria-Button[data-hovered]),
  :where(menu, footer, nav) :where(.react-aria-Link[data-hovered]) {
    background: var(--paper-2);
    color: var(--ink);
  }
  :where(button):active,
  :where(.react-aria-Button[data-pressed]) {
    background: var(--paper-3);
    translate: 0 1px;
  }
  /* The step forward is printed solid. Under the hand it turns to its negative. */
  :where(button[type="submit"]),
  :where(
    footer > :last-child:not([form]),
    [role] > menu > li:last-child:not(:only-child) > *
  ):where(.react-aria-Button, .react-aria-Link) {
    background: var(--ink);
    color: var(--sheet);
  }
  :where(button[type="submit"]):is(:hover, [data-hovered]),
  :where(
      footer > :last-child:not([form]),
      [role] > menu > li:last-child:not(:only-child) > *
    ):where(.react-aria-Button, .react-aria-Link):is(:hover, [data-hovered]) {
    background: var(--sheet);
    color: var(--ink);
  }
  /* What is chosen is printed solid too (image thumbnails draw their own selection frame). */
  :where(button[aria-pressed="true"]:not(:has(> img))),
  :where(button[aria-pressed="true"]:not(:has(> img))):is(
    :hover,
    [data-hovered]
  ) {
    background: var(--ink);
    color: var(--sheet);
  }
  /* A control that cannot act is drawn as a hidden edge: dashed. */
  :where(button):disabled,
  :where(.react-aria-Button)[data-disabled]:not([data-pending]) {
    border-style: dashed;
    background: transparent;
    color: var(--dim);
    cursor: default;
    translate: none;
  }
  /* A control at work is hatched. Its words stay. */
  :is(button, .react-aria-Button):is([aria-busy="true"], [data-pending]):not(
      [data-tour-open="true"]
    ) {
    background: var(--hatch) 0 0 / 200% 200% var(--sheet);
    color: var(--ink);
    cursor: progress;
    text-shadow:
      0 0 3px var(--sheet),
      0 0 3px var(--sheet),
      0 0 6px var(--sheet);
    animation: hatch-drift 1300ms linear infinite;
  }
  @keyframes hatch-drift {
    to {
      background-position: 9.9px 0;
    }
  }

  :where(
    input:not([type="checkbox"], [type="radio"], [type="range"]),
    select,
    textarea
  ) {
    min-inline-size: 0;
    min-block-size: var(--field);
    padding: 6px 12px;
    border: 1px solid var(--line);
    border-radius: 0;
    background: var(--sheet);
    color: var(--ink);
    font: 400 var(--type-text) / var(--lh) var(--sans);
    transition: box-shadow var(--touch) linear;
  }
  :where(input, select, textarea):hover:not(:disabled) {
    box-shadow: inset 0 0 0 1px var(--line);
  }
  :where(input[type="number"]) {
    font-family: var(--mono);
    font-variant-numeric: tabular-nums;
  }
  :where(input, select, textarea) {
    accent-color: var(--ink);
  }
  :where(input, textarea)::placeholder {
    color: var(--dim);
    opacity: 1;
  }
  :where(select) {
    appearance: none;
    padding-inline-end: 34px;
    background-image: var(--chevron);
    background-position: right 12px center;
    background-size: 12px;
    background-repeat: no-repeat;
  }
  :where(input, select, textarea):disabled {
    border-style: dashed;
    background-color: transparent;
    color: var(--dim);
    opacity: 1;
  }
  /* A control with a problem has a red edge of 2px. Its message stands directly after its label. */
  :is(input, select, textarea)[aria-invalid="true"] {
    border-color: var(--danger);
    box-shadow: inset 0 0 0 1px var(--danger);
  }
  /* The message of a field: one caption line in red, drawn out of the lower edge of its control.
     Each form gives it the cell of its control, so nothing under it moves. */
  label:has(> [aria-invalid="true"]) + span[id] {
    display: block;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--danger);
    font: 500 var(--type-caption) / 16px var(--sans);
    pointer-events: none;
    clip-path: inset(0);
    transition:
      clip-path var(--door-in) var(--ease-arrive),
      translate var(--door-in) var(--ease-arrive);
    @starting-style {
      clip-path: inset(0 0 100% 0);
      translate: 0 -6px;
    }
  }
  label:has(> [aria-invalid="true"]) + span[id]::before {
    content: none;
  }
  :where(label, legend) {
    color: var(--dim);
    font-size: var(--type-caption);
    font-weight: 500;
    line-height: 16px;
  }
  :where(label):has(
    > :is(input:not([type="checkbox"], [type="radio"]), select, textarea)
  ) {
    display: grid;
    gap: 6px;
    min-inline-size: 0;
  }
  :where(fieldset) {
    min-inline-size: 0;
    border: 0;
  }

  :where(table) {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }
  :where(th, td) {
    padding: 8px 12px;
    border-block-end: 1px solid var(--pencil);
    text-align: start;
  }
  :where(thead th) {
    border-block-end-color: var(--line);
    color: var(--dim);
    font-size: var(--type-caption);
    font-weight: 500;
  }

  /* A sheet lies on the page: paper, an ink edge, and the hard shadow of a thing with thickness. */
  :where(dialog, [role="dialog"], [role="alertdialog"], [popover]) {
    border: 1px solid var(--line);
    border-radius: 0;
    background: var(--sheet);
    color: var(--ink);
    font: 400 var(--type-text) / var(--lh) var(--sans);
    box-shadow: var(--lift-small);
  }
  :where([popover]) {
    position: fixed;
    max-inline-size: calc(100vw - 24px);
    max-block-size: calc(100dvh - 32px);
    margin: 0;
    padding: 16px;
    overflow: auto;
  }
  :where(dialog)::backdrop {
    background: transparent;
  }

  /* The grammar of a page: one display title, a dim sentence under it, and section heads in the text size. */
  :where(main > * > header h2, main > * > hgroup > h2) {
    font-size: var(--type-page);
    line-height: 1;
    letter-spacing: -0.045em;
  }
  :where(main > * > header p) {
    color: var(--dim);
  }
  :where(progress) {
    appearance: none;
    display: block;
    block-size: 8px;
    border: 0;
    background: var(--paper-3);
    color: var(--ink);
  }
  :where(progress)::-webkit-progress-bar {
    background: var(--paper-3);
  }
  :where(progress)::-webkit-progress-value {
    background: var(--ink);
  }
  :where(progress)::-moz-progress-bar {
    background: var(--ink);
  }
  /* A measure: an ink bar on the empty part of its scale. */
  :where(meter) {
    appearance: none;
    display: inline-block;
    inline-size: 60px;
    block-size: 8px;
    margin: 0;
    border: 0;
    background: var(--paper-3);
    vertical-align: middle;
  }
  :where(meter)::-webkit-meter-bar {
    block-size: 8px;
    border: 0;
    border-radius: 0;
    background: var(--paper-3);
  }
  :where(meter)::-webkit-meter-optimum-value,
  :where(meter)::-webkit-meter-suboptimum-value,
  :where(meter)::-webkit-meter-even-less-good-value {
    border-radius: 0;
    background: var(--ink);
  }
  :where(meter)::-moz-meter-bar {
    border-radius: 0;
    background: var(--ink);
  }
  /* Portal focus guards keep the document color of their original body container. */
  > [data-focus-scope-start],
  > [data-focus-scope-end] {
    color: CanvasText;
  }
  :where(:focus) {
    outline: none;
  }
  /* Focus is an ink line that stands off the control, so it reads on every stock. */
  :where([data-focus-visible], :focus-visible) {
    outline: 2px solid var(--ink);
    outline-offset: 2px;
  }
  :where(.react-aria-Link) {
    color: var(--ink);
    cursor: pointer;
  }

  :where([role="alert"]) {
    --glyph: var(--glyph-alert);
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 8px 10px;
    align-items: start;
    padding: 10px 12px;
    border: 1px solid currentColor;
    background: var(--warn-soft);
    color: var(--warn);
    &::before {
      content: "";
      grid-row: span 2;
      inline-size: 16px;
      block-size: 16px;
      margin-block-start: 3px;
      background: currentColor;
      mask: var(--glyph) center / contain no-repeat;
      -webkit-mask: var(--glyph) center / contain no-repeat;
    }
    > :not(link, meta) {
      grid-column: 2;
    }
    > menu {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    &:has(
      > [itemprop="actionStatus"][href="https://schema.org/FailedActionStatus"]
    ) {
      background: var(--danger-soft);
      color: var(--danger);
    }
  }
  :where([role="note"]) {
    display: flex;
    align-items: start;
    gap: 8px;
    padding: 10px 12px;
    border: 1px solid currentColor;
    background: var(--warn-soft);
    color: var(--warn);
    &::before {
      content: "";
      flex: none;
      inline-size: 16px;
      block-size: 16px;
      margin-block-start: 3px;
      background: currentColor;
      mask: var(--glyph-alert) center / contain no-repeat;
      -webkit-mask: var(--glyph-alert) center / contain no-repeat;
    }
  }
  /* A page that could not be shown, or has nothing to show: a short statement at the head of the sheet. */
  section[aria-label]:has(> h3 + p + :is(button[popovertarget], a)),
  [role="alert"][itemtype="https://schema.org/Action"] {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-inline-size: 28rem;
    margin-block: 48px 24px;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--ink);
    &::before {
      content: none;
    }
    > :not(link, meta) {
      grid-column: 1;
    }
    > p {
      color: var(--dim);
    }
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
  /* Waiting: the sheet is already ruled, and nothing is entered yet. */
  @keyframes ruled-breathe {
    0%,
    38% {
      opacity: 1;
    }
    68% {
      opacity: 0.64;
    }
    100% {
      opacity: 1;
    }
  }
  :where(
    :is(section, article, div)[aria-busy="true"] > ul[aria-hidden="true"]
  ) {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    margin: 0;
    padding: 0;
    list-style: none;
    border-block-start: 1px solid var(--line);
    > li {
      display: block;
      block-size: 56px;
      border-block-end: 1px solid var(--pencil);
      background: linear-gradient(
          90deg,
          transparent var(--gutter),
          var(--placeholder) var(--gutter) 38%,
          transparent 38% 82%,
          var(--placeholder) 82% calc(100% - var(--gutter)),
          transparent calc(100% - var(--gutter))
        )
        0 center / 100% 13px no-repeat;
    }
    > li:nth-child(even) {
      background: linear-gradient(
          90deg,
          transparent var(--gutter),
          var(--placeholder) var(--gutter) 28%,
          transparent 28% 85%,
          var(--placeholder) 85% calc(100% - var(--gutter)),
          transparent calc(100% - var(--gutter))
        )
        0 center / 100% 13px no-repeat;
    }
    @media (prefers-reduced-motion: no-preference) {
      > li {
        animation: ruled-breathe 2200ms cubic-bezier(0.25, 0.1, 0.25, 1)
          infinite;
      }
    }
  }
  [class~="components/app/components/palette"]:is(button) kbd {
    inline-size: auto !important;
  }
  @media (hover: none), (width < 64rem) {
    [class~="components/app/components/palette"]:is(button)
      > span:not([data-command-label]) {
      display: none;
    }
  }
  header > button[aria-label]:has(> span[aria-hidden="true"]) {
    gap: 0;
    font-size: 0;
  }
  header > button[aria-label] > span[aria-hidden="true"] {
    display: inline-block;
    font: 400 20px / 1 var(--sans);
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
`;
