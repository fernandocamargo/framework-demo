import { css } from "framework";

export default () => css`
  a {
    min-block-size: 44px;
    padding: 4px 2px;
    border: 1px solid var(--line);
    background: var(--sheet);
    color: var(--ink);
    transition:
      background-color var(--touch) linear,
      color var(--touch) linear;
  }
  abbr {
    font: 600 13px / 18px var(--mono);
  }
  data {
    color: var(--dim);
    font-size: 11px;
    line-height: 14px;
  }
  a:hover {
    background: var(--paper-2);
    color: var(--ink);
  }
  /* The chosen state is printed solid. */
  a[aria-current="true"],
  a[aria-current="true"]:hover {
    background: var(--ink);
    color: var(--sheet);
  }
  a[aria-current="true"] data {
    color: inherit;
  }
  a[aria-current="true"] meter {
    display: none;
  }
  meter {
    &::-webkit-meter-optimum-value {
      background: var(--paper-3);
    }
    &::-webkit-meter-suboptimum-value {
      background: var(--paper-2);
    }
    &::-webkit-meter-even-less-good-value {
      background: var(--paper);
    }
    &::-moz-meter-bar {
      background: var(--paper);
    }
    &:-moz-meter-optimum::-moz-meter-bar {
      background: var(--paper-3);
    }
    &:-moz-meter-sub-optimum::-moz-meter-bar {
      background: var(--paper-2);
    }
    &:-moz-meter-sub-sub-optimum::-moz-meter-bar {
      background: var(--paper);
    }
  }
`;
