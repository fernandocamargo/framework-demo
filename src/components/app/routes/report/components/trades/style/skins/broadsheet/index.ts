import { css } from "framework";

/* The block holds a head row and the eight trades that the feed keeps (TRADE_LIMIT). */
export default () => css`
  & {
    --trade-padding: var(--space-4);
    --trade-row: 40px;
    min-block-size: calc(
      2 * var(--trade-padding) + 9 * var(--trade-row) + 2.1rem + 2px
    );
    padding: var(--trade-padding);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--space-3);
    min-block-size: 1.6rem;
    margin-block-end: var(--space-2);
  }
  h3 {
    font-size: var(--type-heading);
  }
  a {
    color: var(--link);
    font-size: var(--type-small);
  }
  p {
    color: var(--muted);
  }
  table {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
    caption {
      padding-block-end: var(--space-2);
      color: var(--muted);
      text-align: start;
    }
    th {
      padding: var(--space-2) var(--space-3);
      border-block-end: 1px solid var(--border);
      text-align: start;
    }
    thead th {
      color: var(--muted);
      font-size: var(--type-small);
      font-weight: 600;
    }
  }
  thead > tr {
    block-size: var(--trade-row);
  }
  @media (max-width: 40rem) {
    table {
      font-size: var(--type-small);
      th {
        padding-inline: var(--space-1);
      }
    }
  }
  > section[aria-busy="true"] > svg {
    display: none;
  }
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
