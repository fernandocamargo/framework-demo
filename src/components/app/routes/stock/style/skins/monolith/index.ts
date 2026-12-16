import { css } from "framework";

export default () => css`
  &,
  .board {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
    align-items: start;
  }
  & {
    min-inline-size: 0;
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: end;
    gap: var(--space-3);
    padding: var(--space-4);
    border: 1px solid var(--border);
    background: var(--surface);
  }
  > header h2 {
    font: 700 clamp(2.25rem, 5vw, 5rem) / 0.98 var(--heading);
    letter-spacing: -0.05em;
    overflow-wrap: anywhere;
  }
  > header p {
    max-inline-size: 64ch;
    margin-block-start: var(--space-2);
    color: var(--subtle);
  }
  > header time,
  section[aria-labelledby="stock-shortest"] > h3 {
    font: 600 0.75rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  > dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
    gap: 1px;
    margin: 0;
    border: 1px solid var(--border);
    background: var(--border);
  }
  @media (width >= 64rem) {
    .board {
      grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    }
  }
  .categories {
    padding-inline: var(--gutter);
  }
  section[aria-labelledby="stock-shortest"] {
    border: 1px solid var(--border-strong, var(--border));
    background: var(--surface);
  }
  section[aria-labelledby="stock-shortest"] > h3 {
    padding: var(--space-3) var(--space-4);
    border-block-end: 1px solid var(--border);
    background: var(--plate);
  }
  section[aria-labelledby="stock-shortest"] > ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  &[aria-busy="true"] [data-placeholder-bar],
  &[aria-busy="true"] [data-placeholder-heading] {
    display: inline-block;
    inline-size: 70%;
    block-size: 1lh;
    background: var(--interim-gradient);
  }
  &[aria-busy="true"] [data-stock-table-placeholder] {
    overflow: auto;
  }
`;
