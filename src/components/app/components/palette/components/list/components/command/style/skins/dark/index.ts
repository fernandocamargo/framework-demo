import { css } from "framework";

export default () => css`
  & {
    display: flex;
    align-items: center;
    gap: 16px;
    min-block-size: 44px;
    padding-inline: 16px;
    border-block-end: 1px solid var(--pencil);
    color: var(--ink);
    font-weight: 500;
    cursor: pointer;
    outline: none;
  }
  span {
    flex: 1;
  }
  &[data-disabled] {
    color: var(--dim);
    cursor: default;
  }
  &[data-focused],
  &[data-hovered] {
    background: var(--ink);
    color: var(--sheet);
    kbd {
      border-color: currentColor;
      color: inherit;
    }
  }
`;
