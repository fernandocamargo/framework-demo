import { css } from "framework";

export default () => css`
  & {
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    text-align: start;
  }
  @media (max-width: 40rem) {
    th,
    td {
      padding-inline: var(--space-1);
    }
  }
`;
