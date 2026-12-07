import { css } from "framework";

export default () => css`
  & {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    min-block-size: 44px;
    padding: var(--space-2);
    border-radius: var(--radius-xs);
    color: var(--text);
    font-size: var(--type-small);
  }
  span {
    flex: 1;
  }
  kbd {
    white-space: nowrap;
  }
  &[data-disabled],
  &[data-available="false"] {
    opacity: 1;
  }
  &:is(:hover, :focus-within),
  &[data-focused] {
    background: var(--surface-2);
  }
  &[data-focused] {
    outline: 2px solid currentColor;
    outline-offset: -2px;
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }
`;
