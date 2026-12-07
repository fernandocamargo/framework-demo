import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: var(--space-3);
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border-strong);
    border-inline-start: 4px solid var(--danger);
    border-radius: var(--radius);
    background: var(--surface-3);
    color: var(--text);
    box-shadow: var(--shadow);
    font-size: var(--type-small);
    line-height: 1.5;
    pointer-events: auto;
  }
  & > [role="alert"] {
    display: block;
    min-inline-size: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    color: inherit;
    overflow-wrap: anywhere;
    &::before {
      content: none;
    }
  }
  & > button[slot="close"] {
    inline-size: 44px;
    min-block-size: 44px;
    margin: 0;
    padding: 0;
    border-color: var(--border-strong);
    background: transparent;
    color: var(--muted);
    font-size: var(--type-heading);
    line-height: 1;
    &[data-hovered] {
      border-color: var(--border-strong);
      background: var(--surface-2);
      color: var(--text);
    }
    &[data-focus-visible] {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
      box-shadow: none;
    }
  }
  & {
    border: 2px solid var(--text);
    border-inline-start: 6px solid var(--danger);
    border-radius: 0;
    box-shadow: 6px 6px 0 var(--text);
    font-family: var(--serif);
  }
`;
