import { css } from "framework";

/* Network lab drawer: ruled fault controls above a live hairline-spine activity ledger and a
   pinned tabular telemetry strip. Pure Stockroom paper & ink grammar. */
export default () => css`
  position: fixed;
  inset-block: calc(var(--header) + 8px) calc(var(--footer) + 8px);
  inset-inline-end: 1rem;
  z-index: 200;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  inline-size: min(30rem, calc(100vw - 2rem));
  overflow: hidden;
  padding: 0;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  background: var(--sheet, var(--surface-3));
  color: var(--text);
  box-shadow: var(--shadow);
  transform-origin: right center;
  opacity: 1;
  translate: 0 0;
  scale: 1;
  transition:
    opacity 160ms var(--ease-arrive, ease-out),
    translate 210ms var(--ease-arrive, ease-out),
    scale 210ms var(--ease-arrive, ease-out),
    box-shadow 210ms var(--ease-arrive, ease-out);
  @starting-style {
    opacity: 0;
    translate: 10px 0;
    scale: 0.985;
    box-shadow: 0 0 0 var(--shadow-ink, transparent);
  }

  > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: stretch;
    border-block-end: 1px solid var(--border-strong);
  }
  > header > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-inline-size: 0;
    padding: 12px 16px;
  }
  h2 {
    margin: 0;
    font-size: var(--type-panel, var(--type-heading));
    font-weight: var(--weight-panel, 700);
    line-height: var(--lh, 1.3);
    letter-spacing: var(--tracking-panel, -0.01em);
  }
  > header > div > :is(output, strong) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 8px;
    border: 1px solid var(--pencil, var(--border));
    background: var(--paper-2, var(--surface-2));
    color: var(--dim, var(--muted));
    font-family: var(--mono);
    font-size: var(--type-caption, 12px);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    &::before {
      content: "";
      inline-size: 6px;
      block-size: 6px;
      background: var(--ok);
    }
  }
  > header > div > strong {
    border-color: var(--warn);
    background: var(--warn-soft);
    color: var(--warn);
    font-weight: 600;
    &::before {
      background: var(--spot, var(--warn));
    }
  }
  > header > button {
    inline-size: 48px;
    min-block-size: 48px;
    padding: 0;
    border: 0;
    border-inline-start: 1px solid var(--border-strong);
    background: transparent;
    color: var(--text);
    translate: none;
    > span[aria-hidden="true"] {
      display: inline;
      font: 400 22px / 1 var(--sans);
    }
    &:is(:hover, [data-hovered]) {
      background: var(--ink, var(--text));
      color: var(--sheet, var(--surface));
    }
    &:is([data-focus-visible], :focus-visible) {
      outline-offset: -3px;
    }
  }

  > div {
    overflow-y: auto;
    overscroll-behavior: contain;
    min-block-size: 0;
  }
  > div > p[itemprop="description"] {
    margin: 0;
    padding: 12px 16px;
    border-block-end: 1px solid var(--pencil, var(--border));
    color: var(--dim, var(--muted));
    font-size: var(--type-caption, 12px);
    line-height: 1.5;
  }
  > div > section {
    display: grid;
    gap: 14px;
    padding: 14px 16px 16px;
    border-block-end: 1px solid var(--border-strong);
  }
  > div > section > div {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  > div > section > div > div {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 2px 8px;
  }
  > div > section > div > div > label {
    display: contents;
  }
  > div > section > div > div > output {
    grid-column: 2;
    grid-row: 1;
    color: var(--dim, var(--muted));
    font-size: var(--type-caption, 12px);
  }
  > div > section > div > div > label > input[type="range"] {
    grid-column: 1 / -1;
    grid-row: 2;
  }
  input[type="range"] {
    display: block;
    min-block-size: 36px;
    inline-size: 100%;
    margin: 0;
  }
  output,
  time {
    font-variant-numeric: tabular-nums;
  }
  fieldset {
    margin: 0;
    padding: 0;
  }
  fieldset legend {
    margin-block-end: 4px;
  }
  fieldset label {
    display: inline-flex;
    align-items: center;
    min-block-size: 36px;
    gap: 6px;
    margin-inline-end: 14px;
    color: var(--text);
    font-size: var(--type-small, 13px);
    cursor: pointer;
  }
  > div > section > label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-block-size: 36px;
    color: var(--text);
    font-size: var(--type-small, 13px);
    cursor: pointer;
  }
  menu {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  menu > li > button {
    inline-size: 100%;
    padding-inline: 10px;
    font-size: var(--type-caption, 12px);
    white-space: normal;
    text-align: center;
  }

  [role="tablist"] {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-block-end: 1px solid var(--border-strong);
    background: var(--paper-2, var(--surface-2));
  }
  [role="tab"] {
    display: flex;
    align-items: center;
    justify-content: center;
    min-block-size: 40px;
    padding-inline: 12px;
    color: var(--dim, var(--muted));
    font-size: var(--type-caption, 12px);
    font-weight: 600;
    cursor: pointer;
    border-block-end: 2px solid transparent;
    transition:
      color var(--touch, 80ms) linear,
      border-color var(--touch, 80ms) linear;
  }
  [role="tab"] + [role="tab"] {
    border-inline-start: 1px solid var(--pencil, var(--border));
  }
  [role="tab"][aria-selected="true"] {
    border-block-end-color: var(--ink, var(--accent));
    background: var(--sheet, var(--surface));
    color: var(--text);
  }
  [role="tabpanel"] {
    padding: 14px 16px 16px;
  }

  /* Hairline tree-spine activity ledger: branch color carries semantic state. */
  [role="tabpanel"] > ol {
    position: relative;
    display: grid;
    gap: 2px;
    margin: 0 0 0 6px;
    padding: 0 0 0 18px;
    list-style: none;
    border-inline-start: 1px solid var(--pencil, var(--border));

    > li {
      position: relative;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: baseline;
      gap: 2px 10px;
      padding: 7px 10px;
      border-block-end: 1px solid var(--pencil, var(--border));
      font-size: var(--type-caption, 12px);
      opacity: 1;
      translate: 0 0;
      transition:
        opacity 180ms var(--ease-arrive, ease-out),
        translate 180ms var(--ease-arrive, ease-out);
      @starting-style {
        opacity: 0;
        translate: 0 -4px;
      }
    }
    > li:last-child {
      border-block-end: 0;
    }
    > li:not([itemtype]) {
      color: var(--dim, var(--muted));
      padding-inline-start: 0;
    }
    /* Horizontal L-connector from the vertical spine + semantic state dot. */
    > li[itemtype]::before {
      content: "";
      position: absolute;
      inset-inline-start: -19px;
      inset-block-start: 14px;
      inline-size: 14px;
      block-size: 1px;
      background: var(--ok);
    }
    > li[itemtype]::after {
      content: "";
      position: absolute;
      inset-inline-start: -22px;
      inset-block-start: 11px;
      inline-size: 7px;
      block-size: 7px;
      background: var(--ok);
    }
    > li:has([href="https://schema.org/FailedActionStatus"])::before,
    > li:has([href="https://schema.org/FailedActionStatus"])::after {
      background: var(--danger);
    }
    > li:has([href="https://schema.org/ActiveActionStatus"])::before,
    > li:has([href="https://schema.org/ActiveActionStatus"])::after {
      background: var(--warn);
    }
    > li:has([href="https://schema.org/PotentialActionStatus"])::before {
      background: var(--pencil, var(--border));
    }
    > li:has([href="https://schema.org/PotentialActionStatus"])::after {
      background: var(--sheet, var(--surface));
      border: 1.5px solid var(--dim, var(--muted));
    }
    > li > [itemprop="name"] {
      grid-column: 1;
      grid-row: 1;
      color: var(--dim, var(--muted));
      font-family: var(--mono);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    > li:has([href="https://schema.org/FailedActionStatus"])
      > [itemprop="name"] {
      color: var(--danger);
    }
    > li:has([href="https://schema.org/ActiveActionStatus"])
      > [itemprop="name"] {
      color: var(--warn);
    }
    > li > time {
      grid-column: 2;
      grid-row: 1;
      color: var(--dim, var(--muted));
      font-size: 11px;
    }
    > li > [itemprop="description"] {
      grid-column: 1 / -1;
      grid-row: 2;
      color: var(--text);
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.45;
      overflow-wrap: anywhere;
    }
  }

  /* Pinned tabular telemetry strip. */
  > footer {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-block-start: 1px solid var(--border-strong);
    background: var(--paper-2, var(--surface-2));
  }
  > footer > div {
    display: grid;
    gap: 2px;
    padding: 8px 14px;
  }
  > footer > div + div {
    border-inline-start: 1px solid var(--pencil, var(--border));
  }
  > footer > div > span {
    color: var(--dim, var(--muted));
    font-size: 11px;
    line-height: 1.2;
  }
  > footer > div > :is(output, strong) {
    color: var(--text);
    font-family: var(--mono);
    font-size: 14px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    line-height: 1.2;
  }
  > footer > div:nth-child(2) > strong {
    color: var(--warn);
  }
  > footer > div:nth-child(3) > strong {
    color: var(--danger);
  }

  @media (width < 48rem) {
    > div > section > div {
      grid-template-columns: minmax(0, 1fr);
    }
    menu {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
