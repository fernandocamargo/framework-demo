import { css } from "framework";

export default () => css`
  & {
    color-scheme: dark;
    color: var(--text);
    --accent: #7cdbca;
    --accent-hover: #a3ecdf;
    --surface: #142526;
    --surface-2: #203738;
    --border: #375456;
    --muted: #b2c9c8;
    --text: #edf7f5;
  }

  th,
  td {
    padding: 0.5rem 0.6rem;
    border-block-end: 1px solid var(--border);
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
    meter {
      display: none;
    }
  }
  @media (max-width: 40rem) {
    & {
      font-size: 0.8rem;
    }
  }
`;
