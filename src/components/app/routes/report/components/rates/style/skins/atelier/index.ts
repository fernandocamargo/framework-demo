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
      position: relative;
      clip-path: inset(0);
      transition: clip-path var(--sheet-in) var(--ease-arrive)
        calc(var(--row-step, 0) * var(--stagger-step));
      @starting-style {
        clip-path: inset(0 0 12% 0);
      }
      &::before {
        content: "";
        position: absolute;
        inset: 0 auto 0 0;
        inline-size: 2px;
        background: var(--accent);
        scale: 1 0;
        transform-origin: top;
        pointer-events: none;
        transition: scale var(--index-out) var(--ease-leave);
      }
      &:is(:hover, :focus-within)::before {
        scale: 1 1;
        transition: scale var(--index-in) var(--ease-arrive);
      }
    }
    > div:nth-child(-n + 3) {
      display: none;
    }
    dt {
      color: var(--subtle);
      font: 500 11px / 1.35 var(--mono);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
    dd {
      margin: var(--space-2) 0 0;
      font: 400 var(--type-value) / 1.05 var(--heading);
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
  dl > div:nth-child(5) {
    --row-step: 1;
  }
  dl > div:nth-child(6) {
    --row-step: 2;
  }
  dl > div:nth-child(7) {
    --row-step: 3;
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
