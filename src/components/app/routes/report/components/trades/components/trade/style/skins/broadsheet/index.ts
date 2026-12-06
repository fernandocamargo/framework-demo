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
