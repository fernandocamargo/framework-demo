import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
    min-inline-size: 0;
  }
  > h3 {
    font-size: var(--type-display);
  }
  > p {
    color: var(--subtle);
    font-size: var(--type-small);
  }
  > p:not(:first-of-type),
  > p:first-of-type > [itemprop="abstract"] {
    display: none;
  }
  dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));
    gap: var(--space-3);
    margin: 0;
    > div {
      min-inline-size: 0;
      padding: var(--space-4);
      border: 1px solid var(--border);
      border-radius: var(--radius-l);
      background: var(--surface);
      box-shadow: var(--shadow-card);
    }
    > div:nth-child(-n + 3) {
      display: none;
    }
    dt {
      color: var(--subtle);
      font-size: var(--type-small);
    }
    dd {
      margin: var(--space-2) 0 0;
      font-size: var(--type-value);
      font-weight: 650;
      letter-spacing: -0.035em;
      overflow-wrap: anywhere;
    }
  }
  details,
  > section[aria-labelledby="report-moves"] {
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  summary {
    color: var(--link);
    font-weight: 650;
    cursor: pointer;
  }
  details > ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
    gap: var(--space-2);
  }
  details > ul,
  > section[aria-labelledby="report-moves"] > ul {
    margin: var(--space-2) 0 0;
    padding: 0;
    list-style: none;
  }
  > section[aria-labelledby="report-moves"] > ul > li {
    display: flex;
    justify-content: space-between;
    gap: var(--space-2);
    padding-block: var(--space-2);
    border-block-end: 1px solid var(--border);
  }
  &[aria-busy="true"] [data-placeholder-bar],
  &[aria-busy="true"] [data-placeholder-heading] {
    display: inline-block;
    inline-size: 70%;
    block-size: 1lh;
    background: linear-gradient(
      90deg,
      var(--placeholder),
      color-mix(in srgb, var(--placeholder) 85%, var(--ink) 15%),
      var(--placeholder)
    );
    background-size: 200% 100%;
    border-radius: var(--interim-radius);
    animation: framework-interim-breathe 2.2s linear infinite;
  }
  &[aria-busy="true"] table {
    inline-size: 100%;
  }
  &[aria-busy="true"] td {
    height: 44px;
  }
  &[aria-busy="true"] [data-rates-table-placeholder],
  &[aria-busy="true"] [data-stock-table-placeholder] {
    overflow: auto;
  }
  &[aria-busy="true"] [data-trades-placeholder] {
    block-size: 292px;
  }
`;
