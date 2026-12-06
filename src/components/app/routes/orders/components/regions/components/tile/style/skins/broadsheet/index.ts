import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  a {
    padding: 0.2rem;
    border-inline-end: 1px solid var(--text);
    border-block-end: 1px solid var(--text);
    &:hover {
      background: var(--surface-2);
    }
    &:focus-visible {
      outline-offset: -4px;
    }
    &[aria-current="true"] {
      background: var(--text);
      color: var(--surface);
      abbr,
      data {
        background: var(--text);
        color: var(--surface);
      }
    }
  }
  abbr {
    font-family: var(--sans);
    letter-spacing: 0.06em;
    background: var(--surface);
    padding-inline: 0.2rem;
  }
  data {
    background: var(--surface);
    padding-inline: 0.15rem;
    font-family: var(--serif);
    font-size: 0.8rem;
    font-variant-numeric: lining-nums;
  }
  meter {
    &::-webkit-meter-optimum-value {
      background: repeating-linear-gradient(
        45deg,
        var(--text) 0 2px,
        transparent 2px 4px
      );
    }
    &::-webkit-meter-suboptimum-value {
      background: repeating-linear-gradient(
        45deg,
        var(--text) 0 1px,
        transparent 1px 5px
      );
    }
    &::-webkit-meter-even-less-good-value {
      background: repeating-linear-gradient(
        45deg,
        var(--muted) 0 1px,
        transparent 1px 9px
      );
    }
    &::-moz-meter-bar {
      background: repeating-linear-gradient(
        45deg,
        var(--muted) 0 1px,
        transparent 1px 9px
      );
    }
    &:-moz-meter-optimum::-moz-meter-bar {
      background: repeating-linear-gradient(
        45deg,
        var(--text) 0 2px,
        transparent 2px 4px
      );
    }
    &:-moz-meter-sub-optimum::-moz-meter-bar {
      background: repeating-linear-gradient(
        45deg,
        var(--text) 0 1px,
        transparent 1px 5px
      );
    }
    &:-moz-meter-sub-sub-optimum::-moz-meter-bar {
      background: repeating-linear-gradient(
        45deg,
        var(--muted) 0 1px,
        transparent 1px 9px
      );
    }
  }
`;
