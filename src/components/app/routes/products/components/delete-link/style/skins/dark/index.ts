import { css } from "framework";

export default () => css`
  & {
    color: var(--danger);
  }
  &:hover {
    background: var(--danger);
    color: var(--sheet);
  }
`;
