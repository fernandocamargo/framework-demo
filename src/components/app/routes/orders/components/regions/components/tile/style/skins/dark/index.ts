import { css } from "framework";

export default () => css`
  & {
    color-scheme: dark;
    color: var(--text);
  }

  a {
    padding: 0.3rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-s);
    &:hover {
      border-color: var(--border-strong);
    }
    &:focus-visible {
      outline-offset: 2px;
    }
    &[aria-current="true"] {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent);
    }
  }
  data {
    font-size: 0.78rem;
    font-variant-numeric: tabular-nums;
  }
  meter {
    &::-webkit-meter-optimum-value {
      background: color-mix(in oklab, var(--accent) 55%, var(--surface));
    }
    &::-webkit-meter-suboptimum-value {
      background: color-mix(in oklab, var(--accent) 30%, var(--surface));
    }
    &::-webkit-meter-even-less-good-value {
      background: color-mix(in oklab, var(--accent) 12%, var(--surface));
    }
    &::-moz-meter-bar {
      background: color-mix(in oklab, var(--accent) 12%, var(--surface));
    }
    &:-moz-meter-optimum::-moz-meter-bar {
      background: color-mix(in oklab, var(--accent) 55%, var(--surface));
    }
    &:-moz-meter-sub-optimum::-moz-meter-bar {
      background: color-mix(in oklab, var(--accent) 30%, var(--surface));
    }
    &:-moz-meter-sub-sub-optimum::-moz-meter-bar {
      background: color-mix(in oklab, var(--accent) 12%, var(--surface));
    }
  }
`;
