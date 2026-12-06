import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 0.4rem 0.6rem;
    border-block-end: 1px solid var(--border-strong);
  }
  td:nth-child(n + 2) {
    text-align: end;
  }
  meter {
    display: none;
  }
  @media (max-width: 40rem) {
    & {
      font-size: 0.8rem;
    }
    th,
    td {
      padding-inline: 0.2rem;
    }
  }
`;
