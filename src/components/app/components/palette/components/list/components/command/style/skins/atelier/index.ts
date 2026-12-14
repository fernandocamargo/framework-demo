import { css } from "framework";

export default () => css`
  & {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-block-size: 40px;
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-s);
    cursor: pointer;
  }
  span {
    flex: 1;
  }
  &:is([data-focused], [data-hovered]) {
    background: var(--accent-soft);
    color: var(--link);
  }
  &[data-disabled] {
    color: var(--muted);
    cursor: default;
  }
`;
