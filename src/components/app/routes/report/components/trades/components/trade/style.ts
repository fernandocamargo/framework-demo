import { css } from "framework";

export default () => css`
  & {
    --trade-row: 2.6rem;
    block-size: var(--trade-row);
  }

  & {
    font-variant-numeric: tabular-nums;
  }

  td {
    padding: 0.5rem 0.6rem;
    border-block-end: 1px solid var(--border);
    text-align: start;
  }

  @media (max-width: 40rem) {
    & {
      font-size: 0.8rem;
    }
    td {
      padding-inline: 0.2rem;
    }
  }

  &:last-child td {
    border-block-end: 0;
  }
`;
