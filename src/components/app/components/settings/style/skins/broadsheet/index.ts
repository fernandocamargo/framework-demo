import { css } from "framework";

export default () => css`
  & {
    margin-inline-end: auto;
  }
  [popover] {
    inset: auto auto
      calc(
        var(--footer) + var(--popover-gap, 8px) + env(safe-area-inset-bottom)
      )
      var(--space-3);
    inline-size: min(20rem, calc(100vw - var(--space-5)));
    text-align: start;
    fieldset + fieldset {
      margin-block-start: var(--space-4);
    }
  }
  fieldset {
    min-inline-size: 0;
  }
  legend {
    margin-block-end: var(--space-2);
    color: var(--muted);
    font-size: var(--type-caption);
  }
  menu {
    display: flex;
    flex-wrap: wrap;
    gap: 0;
    border: 1px solid var(--border-control, var(--text));
    border-radius: var(--radius-s);
    background: var(--surface-2);
    padding: 2px;
    margin: 0;
    list-style: none;
  }
  @supports (position-area: block-start span-inline-end) {
    [popover] {
      inset: auto;
      position-area: block-start span-inline-end;
      position-try-fallbacks: flip-block, flip-inline;
      margin: var(--popover-gap, 8px) 0;
    }
  }
  @media (width < 48rem) {
    & {
      margin-inline-end: 0;
    }
    > button {
      inline-size: 100%;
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
  [popover] {
    border: 2px solid var(--text);
    background: var(--surface);
    box-shadow: var(--shadow);
  }
  legend {
    font-style: italic;
  }
`;
