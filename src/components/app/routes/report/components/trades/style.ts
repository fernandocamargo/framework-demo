import { TRADE_LIMIT } from "@/services/trades/constants";
import { css } from "framework";

export default () => css`
  & {
    --trade-padding: clamp(0.75rem, 2.4vw, 1.25rem);
    --trade-row: 2.6rem;
    min-block-size: calc(
      2 * var(--trade-padding) + ${TRADE_LIMIT + 1} * var(--trade-row) +
        2.1rem + 2px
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
    gap: 0.75rem;
    min-block-size: 1.6rem;
    margin-block-end: 0.5rem;
  }
  h3 {
    font-size: 1.05rem;
  }
  a {
    color: var(--accent);
    font-size: 0.85rem;
  }
  p {
    color: var(--muted);
  }
  table {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
    caption {
      padding-block-end: 0.5rem;
      color: var(--muted);
      text-align: start;
    }
    th {
      padding: 0.5rem 0.6rem;
      border-block-end: 1px solid var(--border);
      text-align: start;
    }
    thead th {
      color: var(--muted);
      font-size: 0.8rem;
      font-weight: 600;
    }
  }
  thead > tr {
    block-size: var(--trade-row);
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
