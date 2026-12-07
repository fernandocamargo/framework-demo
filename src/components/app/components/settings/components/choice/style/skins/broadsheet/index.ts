import { css } from "framework";

export default () => css`
  & {
    flex: 1;
    min-inline-size: 0;
  }
  button {
    inline-size: 100%;
    min-block-size: var(--segment);
    padding: 4px 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--muted);
    font-size: var(--type-caption);
    white-space: nowrap;
  }
  button[aria-pressed="true"] {
    background: var(--selected, var(--surface));
    color: var(--text);
    font-weight: 600;
    &:is(:hover, [data-hovered]) {
      background: var(--selected, var(--surface));
      color: var(--text);
    }
  }
`;
