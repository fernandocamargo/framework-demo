import { css } from "framework";

export default () => css`
  & {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 0.25rem;
  }
  span {
    flex: 1;
  }
  kbd {
    white-space: nowrap;
  }
  &[data-disabled],
  &[data-available="false"] {
    opacity: 0.6;
  }
  &[data-focused] {
    outline: 2px solid currentColor;
    outline-offset: -2px;
  }
`;
