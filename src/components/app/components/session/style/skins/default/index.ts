import { css } from "framework";

/* The account: the last cell of the title block, and a sheet that is drawn out of the block's lower rule. */
export default () => css`
  & {
    display: flex;
    min-inline-size: 0;
  }
  > button {
    block-size: 100%;
    max-inline-size: clamp(6rem, 18vw, 15rem);
    padding-inline: var(--gutter);
    border: 0;
    background: transparent;
    font-weight: 500;
    translate: none;
    anchor-name: --account;
  }
  > button > span {
    display: flex;
    align-items: center;
    gap: 8px;
    min-inline-size: 0;
    > span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  > button img {
    flex: none;
    inline-size: 20px;
    block-size: 20px;
    border-radius: var(--radius-full);
    background: var(--paper-3);
    object-fit: cover;
  }
  &&:has([popover]:popover-open) > button[popovertarget],
  &&:has([popover]:popover-open)
    > button[popovertarget]:is(:hover, [data-hovered]) {
    background: var(--ink);
    color: var(--sheet);
  }

  [popover] {
    inset: var(--header) max(0px, calc((100vw - var(--content-width)) / 2)) auto
      auto;
    inline-size: min(21rem, 100vw);
    padding: 0;
    box-shadow: 0 0 0 var(--shadow-ink);
    text-align: start;
    transform-origin: top right;
    /* Gone: tucks cleanly back toward the title block rule without turning ghostly over the page. */
    opacity: 0;
    translate: 0 -4px;
    scale: 0.98;
    transition:
      opacity 160ms var(--ease-leave),
      translate 220ms var(--ease-leave),
      scale 220ms var(--ease-leave),
      box-shadow 220ms var(--ease-leave),
      display 220ms allow-discrete,
      overlay 220ms allow-discrete;
  }
  [popover]:popover-open {
    box-shadow: var(--lift-small);
    opacity: 1;
    translate: 0 0;
    scale: 1;
    transition:
      opacity 120ms var(--ease-arrive),
      translate var(--door-in) var(--ease-arrive),
      scale var(--door-in) var(--ease-arrive),
      box-shadow var(--door-in) var(--ease-arrive),
      display var(--door-in) allow-discrete,
      overlay var(--door-in) allow-discrete;
    @starting-style {
      box-shadow: 0 0 0 var(--shadow-ink);
      opacity: 0;
      translate: 0 -4px;
      scale: 0.98;
    }
  }
  @supports (position-area: block-end span-inline-start) {
    [popover] {
      inset: auto;
      position-anchor: --account;
      position-area: block-end span-inline-start;
      margin: 0 -1px 0 0;
    }
  }
  [popover] > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    padding-inline-start: 16px;
    border-block-end: 1px solid var(--line);
  }
  [popover] > header > h2 {
    font: 700 var(--type-text) / var(--lh) var(--heading);
    letter-spacing: -0.01em;
  }
  [popover] > header > button {
    inline-size: 44px;
    min-block-size: 44px;
    padding: 0;
    border: 0;
    border-inline-start: 1px solid var(--line);
    background: transparent;
    font-size: 0;
    translate: none;
    > span[aria-hidden="true"] {
      font: 400 20px / 1 var(--sans);
    }
    &:hover {
      background: var(--ink);
      color: var(--sheet);
    }
  }
  [popover] > div[aria-busy="true"] {
    min-block-size: 20rem;
    padding: 16px;
  }
  [popover] > div[aria-busy="true"] > output {
    display: block;
    margin-block-end: 12px;
    color: var(--dim);
    font-size: var(--type-caption);
  }
  @media (width < 48rem) {
    > button {
      min-inline-size: 0;
      max-inline-size: min(11rem, 100%);
      padding-inline: 14px;
    }
    [popover] {
      inset: var(--header) 0 auto;
      inline-size: 100%;
      max-inline-size: none;
      border-inline: 0;
      box-shadow: none;
    }
    @supports (position-area: block-end span-inline-start) {
      [popover] {
        inset: var(--header) 0 auto;
        position-area: none;
        margin: 0;
      }
    }
  }
  section&&[role="alert"] {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--danger);
    &::before {
      content: none;
    }
  }
  section&[role="alert"]:has(> [popover]) {
    block-size: calc(var(--header) - 1px);
    padding-inline: 8px;
  }
  section&[role="alert"] > button {
    block-size: var(--control);
    max-inline-size: none;
    padding-inline: 8px;
    color: inherit;
    white-space: nowrap;
  }
  section&[role="alert"] > button:first-child {
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  section&[role="alert"] > button + button {
    flex: none;
  }
  section&[role="alert"] > div > p.message {
    padding: 16px;
    color: var(--dim);
  }
`;
