import { css } from "framework";

/* The live trades: a ruled table that the feed writes into. */
export default () => css`
  & {
    min-inline-size: 0;
    margin-inline: calc(var(--gutter) * -1);
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    padding: 32px var(--gutter) 12px;
  }
  > header a {
    color: var(--dim);
    font-size: var(--type-caption);
  }
  > header a:hover {
    color: var(--sheet);
  }
  table {
    inline-size: 100%;
    table-layout: fixed;
    font-variant-numeric: tabular-nums;
  }
  table thead th {
    padding: 8px 12px;
    border-block: 1px solid var(--line);
    text-align: end;
    white-space: nowrap;
  }
  table thead th:nth-child(1) {
    inline-size: 26%;
  }
  table thead th:nth-child(2) {
    inline-size: 14%;
  }
  table thead th:nth-child(3) {
    inline-size: 30%;
  }
  table thead th:nth-child(4) {
    inline-size: 30%;
  }
  table thead th:first-child {
    padding-inline-start: var(--gutter);
    text-align: start;
  }
  table thead th:last-child {
    padding-inline-end: var(--gutter);
  }
  > [data-trades-body][aria-busy="true"] {
    border-block: 1px solid var(--line);
  }
  > [data-trades-body][aria-busy="true"] > output {
    display: block;
    padding: 10px var(--gutter);
    border-block-end: 1px solid var(--pencil);
    color: var(--dim);
    font-size: var(--type-caption);
  }
  > [data-trades-body][aria-busy="true"] > svg {
    display: block;
    fill: none;
    background: repeating-linear-gradient(
      to bottom,
      transparent 0 39px,
      var(--pencil) 39px 40px
    );
  }
`;
