import { css } from "framework";

export default () => css`
  & {
    --trade-row: 40px;
    block-size: var(--trade-row);
  }

  & {
    font-variant-numeric: tabular-nums;
  }

  td {
    padding: var(--space-2) var(--space-3);
    border-block-end: 1px solid var(--border);
    text-align: start;
  }

  @media (max-width: 40rem) {
    & {
      font-size: var(--type-small);
    }
    td {
      padding-inline: var(--space-1);
    }
  }

  &:last-child td {
    border-block-end: 0;
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
    font-variant-numeric: tabular-nums;
  }

  td {
    padding: 0.4rem 0.6rem;
    border-block-end: 1px solid var(--border-strong);
    text-align: start;
  }

  td:nth-child(n + 2) {
    text-align: end;
  }
  @media (max-width: 40rem) {
    & {
      font-size: 0.8rem;
    }
    td {
      padding-inline: 0.2rem;
    }
  }
`;
