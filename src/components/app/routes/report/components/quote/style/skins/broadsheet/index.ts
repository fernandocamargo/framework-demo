import { css } from "framework";

export default () => css`
  & {
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: var(--space-2) var(--space-3);
    border-block-end: 1px solid var(--border);
    text-align: start;
  }
  th > span {
    display: block;
    color: var(--muted);
    font-size: var(--type-caption);
    font-weight: 400;
  }
  meter {
    appearance: none;
    display: inline-block;
    vertical-align: middle;
    inline-size: 6rem;
    block-size: 0.6rem;
    margin-inline-start: var(--space-2);
    border: 0;
    border-radius: var(--radius-s);
    background: var(--surface-2);
    &::-webkit-meter-bar {
      border: 0;
      border-radius: var(--radius-s);
      background: var(--surface-2);
    }
    &::-webkit-meter-optimum-value,
    &::-webkit-meter-suboptimum-value,
    &::-webkit-meter-even-less-good-value {
      background: var(--accent);
    }
    &::-moz-meter-bar {
      background: var(--accent);
    }
  }
  @media (max-width: 40rem) {
    & {
      font-size: var(--type-small);
    }
    th,
    td {
      padding-inline: var(--space-1);
    }
    meter {
      display: none;
    }
  }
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
