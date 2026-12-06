import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  table {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
    caption {
      font-family: var(--sans);
      font-size: 0.74rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      text-align: start;
      padding-block-end: 0.4rem;
    }
    th {
      padding: 0.4rem 0.6rem;
      border-block-end: 1px solid var(--border-strong);
      text-align: start;
    }
    thead th {
      font-family: var(--sans);
      font-size: 0.66rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      border-block-end-width: 2px;
    }
  }
  @media (max-width: 40rem) {
    table {
      font-size: 0.8rem;
      th {
        padding-inline: 0.2rem;
      }
    }
  }
`;
