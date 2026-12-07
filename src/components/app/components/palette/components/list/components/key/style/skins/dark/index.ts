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
  }
  &:last-child {
    border-block-end: 0;
  }
  kbd {
    min-inline-size: 28px;
  }
  span {
    flex: 1;
  }
  small {
    font-family: var(--mono);
  }
  &[data-available="false"] {
    color: var(--dim);
  }
`;
