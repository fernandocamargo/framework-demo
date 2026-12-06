import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: 0.75rem;
    min-inline-size: 0;
    padding: 0.85rem 1rem;
    border: 1px solid var(--border-strong);
    border-inline-start: 4px solid var(--danger);
    border-radius: var(--radius);
    background: var(--surface);
    color: var(--text);
    box-shadow: 0 2px 6px rgb(0 0 0 / 20%);
    font-size: 0.9rem;
    line-height: 1.5;
    pointer-events: auto;
  }
  & > .react-aria-ToastContent[role="alert"] {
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
  & > .react-aria-Button[slot="close"] {
    inline-size: 2rem;
    min-block-size: 2rem;
    margin: -0.25rem -0.35rem 0 0;
    padding: 0;
    border-color: transparent;
    background: transparent;
    color: var(--muted);
    font-size: 1.25rem;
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
`;
