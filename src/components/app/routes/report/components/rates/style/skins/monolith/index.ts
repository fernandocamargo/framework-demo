import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
  }
  .cockpit,
  .stage,
  .rail {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--space-4);
  }
  @media (width >= 64rem) {
    .cockpit {
      grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
      align-items: start;
    }
  }
  .hero,
  .places,
  .rail > section[aria-labelledby="report-moves"] {
    border: 1px solid var(--border);
    background: var(--surface);
  }
  .hero > h3 {
    padding: var(--space-4) var(--space-4) 0;
    font: 700 clamp(2rem, 3.8vw, 4rem) / 0.98 var(--heading);
    letter-spacing: -0.05em;
    overflow-wrap: anywhere;
  }
  .hero > p {
    padding: var(--space-3) var(--space-4);
    color: var(--subtle);
    font-size: var(--type-small);
    overflow-wrap: anywhere;
  }
  .hero > dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));
    gap: 1px;
    margin: 0;
    border-block-start: 1px solid var(--border);
    background: var(--border);
  }
  .hero > dl > div {
    padding: var(--space-3) var(--space-4);
    background: var(--surface);
    overflow-wrap: anywhere;
  }
  .hero dt,
  .rail > section[aria-labelledby="report-moves"] > h3,
  .places > summary {
    font: 600 0.75rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .hero dd {
    margin: var(--space-2) 0 0;
    font: 650 clamp(1.5rem, 2.5vw, 2.5rem) / 1 var(--heading);
    font-variant-numeric: tabular-nums;
  }
  .hero dd > data {
    font: inherit;
  }
  .toolbar {
    display: flex;
    justify-content: end;
    padding-block-end: var(--space-2);
    border-block-end: 1px solid var(--border);
  }
  .quotes,
  .tape {
    padding-inline: var(--gutter);
  }
  .places > summary {
    padding: var(--space-3) var(--space-4);
    cursor: pointer;
  }
  .places > ul,
  .rail > section[aria-labelledby="report-moves"] > ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .places > ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  }
  .places > ul > li,
  .rail > section[aria-labelledby="report-moves"] > ul > li {
    padding: var(--space-2) var(--space-4);
    border-block-start: 1px solid var(--border);
    overflow-wrap: anywhere;
  }
  .rail > section[aria-labelledby="report-moves"] > h3 {
    padding: var(--space-3) var(--space-4);
    background: var(--plate);
  }
  .rail > section[aria-labelledby="report-moves"] > ul > li {
    display: flex;
    justify-content: space-between;
    gap: var(--space-2);
    font-family: var(--mono);
    font-variant-numeric: tabular-nums;
  }
  &[aria-busy="true"] [data-placeholder-bar],
  &[aria-busy="true"] [data-placeholder-heading] {
    display: inline-block;
    inline-size: 70%;
    block-size: 1lh;
    background: var(--interim-gradient);
  }
  &[aria-busy="true"] [data-rates-table-placeholder] {
    overflow: auto;
  }
`;
