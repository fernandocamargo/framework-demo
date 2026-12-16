import { css } from "framework";

export default () => css`
  && {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: var(--space-2);
    padding: var(--space-3);
    border: 1px solid var(--border-strong);
    border-inline-start: 3px solid var(--danger);
    border-radius: 0px;
    background: var(--layer);
    color: var(--text);
    box-shadow: none;
    pointer-events: auto;
    clip-path: inset(0 0 0 0);
    opacity: 1;
    transition:
      clip-path var(--motion-enter),
      opacity var(--motion-enter);
    @starting-style {
      clip-path: inset(0 0 100% 0);
      opacity: 0;
    }
  }
  & > [role="alert"] {
    padding: 5px var(--space-1);
    border: 0;
    background: transparent;
    color: inherit;
  }
  & > button[slot="close"] {
    inline-size: var(--control);
    padding: 0;
    border-color: transparent;
    border-radius: 0px;
    color: var(--subtle);
    font-size: 18px;
    &:is(:hover, [data-hovered]) {
      border-color: var(--ink);
      background: var(--surface-2);
      color: var(--text);
    }
  }
`;
