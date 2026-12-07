import { css } from "framework";

/* A notice: a small sheet with a red edge, drawn up from its lower edge. */
export default () => css`
  /* A toast is an alertdialog, and Root's recipe for a sheet has this folder's weight: the selector is doubled. */
  && {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: stretch;
    min-inline-size: 0;
    padding-inline-start: 4px;
    border: 1px solid var(--line);
    background: var(--sheet);
    color: var(--ink);
    box-shadow:
      inset 4px 0 0 var(--danger),
      var(--lift-small);
    font-size: 13px;
    line-height: 20px;
    pointer-events: auto;
    clip-path: inset(0 -8px -8px -8px);
    transition:
      clip-path var(--sheet-in) var(--ease-arrive),
      translate var(--sheet-in) var(--ease-arrive);
    @starting-style {
      clip-path: inset(100% -8px -8px -8px);
      translate: 0 8px;
    }
  }
  > [role="alert"] {
    display: block;
    min-inline-size: 0;
    padding: 12px 14px;
    border: 0;
    background: transparent;
    color: inherit;
    overflow-wrap: anywhere;
    &::before {
      content: none;
    }
  }
  > button[slot="close"] {
    inline-size: 44px;
    block-size: auto;
    min-block-size: 44px;
    margin: 0;
    padding: 0;
    border: 0;
    border-inline-start: 1px solid var(--line);
    background: transparent;
    color: var(--ink);
    font: 400 20px / 1 var(--sans);
    translate: none;
    &[data-hovered] {
      background: var(--ink);
      color: var(--sheet);
    }
  }
  [slot="title"] {
    font-size: var(--type-text);
  }
`;
