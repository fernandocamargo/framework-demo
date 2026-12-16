import { css } from "framework";

export default () => css`
  & {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    min-block-size: var(--control);
    padding: var(--space-2) var(--space-4);
    border-block-end: 1px solid var(--border);
    border-radius: 0px;
    color: var(--text);
    font-weight: 500;
    cursor: pointer;
    outline: none;
    transition:
      background-color var(--touch) var(--ease),
      color var(--touch) var(--ease);
    &:last-child {
      border-block-end: 0;
    }
  }
  span {
    flex: 1;
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }
  &:is([data-focused], [data-hovered]) {
    background: var(--accent-soft);
    color: var(--link);
    kbd {
      border-color: var(--accent);
      color: var(--link);
    }
  }
  &[data-disabled] {
    color: var(--muted);
    cursor: default;
  }
`;
