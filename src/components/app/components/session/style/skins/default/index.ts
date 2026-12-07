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
  &:has([popover]:popover-open) > button {
    background: var(--ink);
    color: var(--sheet);
  }

  [popover] {
    inset: var(--header) max(0px, calc((100vw - var(--content-width)) / 2)) auto
      auto;
    inline-size: min(21rem, 100vw);
    padding: 0;
    box-shadow: var(--lift-small);
    text-align: start;
    /* Gone: folded back up into the rule. */
    clip-path: inset(0 -8px 100% -8px);
    translate: 0 -6px;
    transition:
      clip-path var(--door-out) var(--ease-leave),
      translate var(--door-out) var(--ease-leave),
      display var(--door-out) allow-discrete,
      overlay var(--door-out) allow-discrete;
  }
  [popover]:popover-open {
    clip-path: inset(0 -8px -8px -8px);
    translate: 0 0;
    transition:
      clip-path var(--door-in) var(--ease-arrive),
      translate var(--door-in) var(--ease-arrive),
      display var(--door-in) allow-discrete,
      overlay var(--door-in) allow-discrete;
    @starting-style {
      clip-path: inset(0 -8px 100% -8px);
      translate: 0 -6px;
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
  [popover] > div {
    display: grid;
  }
  /* Under each field a line is kept free for its message. */
  form {
    display: grid;
    gap: 26px;
    padding: 16px 16px 16px;
    border-block-end: 1px solid var(--line);
  }
  form > label:nth-of-type(1),
  form > label:nth-of-type(1) + span[id] {
    grid-area: 1 / 1;
  }
  form > label:nth-of-type(2),
  form > label:nth-of-type(2) + span[id] {
    grid-area: 2 / 1;
  }
  form > label + span[id] {
    align-self: end;
    translate: 0 calc(100% + 5px);
  }
  input {
    inline-size: 100%;
  }
  form > button {
    grid-row: auto;
  }
  [popover] > div > small {
    padding: 12px 16px 6px;
    font-weight: 500;
  }
  [popover] > div > button[value] {
    justify-content: space-between;
    min-block-size: 44px;
    padding-inline: 16px;
    border: 0;
    border-block-start: 1px solid var(--pencil);
    background: transparent;
    font-weight: 500;
    translate: none;
    > small {
      font-family: var(--mono);
    }
    &:is(:hover, [data-hovered]) {
      background: var(--ink);
      color: var(--sheet);
      > small {
        color: inherit;
      }
    }
  }
  [popover] > div > button:not([value]) {
    margin: 16px;
  }
  @media (width < 48rem) {
    > button {
      max-inline-size: 11rem;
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
  &&[role="alert"] {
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
  &[role="alert"]:has(> [popover]) {
    block-size: calc(var(--header) - 1px);
    padding-inline: 8px;
  }
  &[role="alert"] > button {
    block-size: var(--control);
    max-inline-size: none;
    padding-inline: 8px;
    color: inherit;
    white-space: nowrap;
  }
  &[role="alert"] > button:first-child {
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  &[role="alert"] > button + button {
    flex: none;
  }
  &[role="alert"] > div > p {
    padding: 16px;
    color: var(--dim);
  }
`;
