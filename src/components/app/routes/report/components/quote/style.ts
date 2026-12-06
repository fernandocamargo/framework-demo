import { css } from "framework";

export default () => css`
  & {
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 0.5rem 0.6rem;
    border-block-end: 1px solid var(--border);
    text-align: start;
  }
  .currency-name {
    display: block;
    color: var(--muted);
    font-size: 0.85em;
    font-weight: 400;
  }
  meter {
    appearance: none;
    display: inline-block;
    vertical-align: middle;
    inline-size: 6rem;
    block-size: 0.6rem;
    margin-inline-start: 0.5rem;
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
      font-size: 0.8rem;
    }
    th,
    td {
      padding-inline: 0.2rem;
    }
    meter {
      display: none;
    }
  }
`;
