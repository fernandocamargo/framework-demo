import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: var(--space-2);
    padding: var(--space-3);
    border: 1px solid var(--border);
    border-inline-start: 3px solid var(--danger);
    border-radius: var(--radius-l);
    background: var(--layer);
    color: var(--text);
    box-shadow: var(--shadow);
    pointer-events: auto;
  }
  & > [role="alert"] {
    padding: 5px var(--space-1);
    background: transparent;
    color: inherit;
  }
  & > button[slot="close"] {
    inline-size: var(--control);
    padding: 0;
    border-color: transparent;
    color: var(--subtle);
    font-size: 18px;
  }
`;
