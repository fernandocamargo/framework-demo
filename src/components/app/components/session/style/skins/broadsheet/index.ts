import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    font-family: var(--serif);
  }
  &:has(> button) {
    max-inline-size: clamp(6rem, 14vw, 12rem);
  }
  > button {
    max-inline-size: 100%;
    anchor-name: --account;
  }
  > button > span {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-inline-size: 0;
    > span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  > button img {
    flex: none;
    border: 1px solid var(--text);
    object-fit: cover;
    filter: grayscale(1);
  }
  &&:has([popover]:popover-open) > button[popovertarget],
  &&:has([popover]:popover-open)
    > button[popovertarget]:is(:hover, [data-hovered]) {
    background: var(--text);
    color: var(--surface);
  }
  [popover] {
    inset: calc(var(--header) + var(--popover-gap, 8px)) var(--space-3) auto
      auto;
    inline-size: min(20rem, calc(100vw - var(--space-5)));
    border: 2px solid var(--text);
    background: var(--surface);
    box-shadow: 0 0 0 var(--text);
    text-align: start;
    transform-origin: top right;
    opacity: 0;
    translate: 0 -4px;
    scale: 0.98;
    transition:
      opacity 160ms cubic-bezier(0.32, 0, 0.67, 0),
      translate 220ms cubic-bezier(0.32, 0, 0.67, 0),
      scale 220ms cubic-bezier(0.32, 0, 0.67, 0),
      box-shadow 220ms cubic-bezier(0.32, 0, 0.67, 0),
      display 220ms allow-discrete,
      overlay 220ms allow-discrete;
  }
  [popover]:popover-open {
    box-shadow: var(--shadow);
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
      box-shadow: 0 0 0 var(--text);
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
      position-try-fallbacks: flip-block, flip-inline;
      margin: var(--popover-gap, 8px) 0;
    }
  }
  [popover] > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: 8px;
    margin-block-end: 16px;
  }
  [popover] > header > h2 {
    font-size: var(--type-heading);
    font-weight: 600;
  }
  [popover] > header > button {
    inline-size: var(--control);
    min-block-size: var(--control);
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--muted);
    font-size: 0;
    > span[aria-hidden="true"] {
      display: inline;
      font-size: var(--type-heading);
    }
    &:hover {
      background: var(--surface-3);
      color: var(--text);
    }
  }
  [popover] > div[aria-busy="true"] {
    min-block-size: 20rem;
  }
  [popover] > div[aria-busy="true"] > output {
    display: block;
    color: var(--muted);
    font-size: var(--type-small);
    font-style: italic;
  }
  [popover] > div[aria-busy="true"] > ul[aria-hidden="true"] {
    display: grid;
    gap: 10px;
    margin-block-start: 12px;
    > li {
      block-size: 32px;
      border: 1px solid var(--interim-border);
      background: var(--interim-fill);
    }
  }
  @media (width < 48rem) {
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
    gap: var(--space-2);
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--danger);
    font-style: normal;
    &::before {
      content: none;
    }
  }
  section&[role="alert"]:has(> [popover]) {
    padding-inline: var(--space-2);
  }
  section&[role="alert"] > button {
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
    padding: var(--space-4);
    color: var(--muted);
  }
`;
