import { css } from "framework";

export default () => css`
  > button {
    padding: var(--space-2) 14px;
    cursor: pointer;
  }
  data {
    margin-inline-start: var(--space-2);
    font-variant-numeric: tabular-nums;
  }
`;
