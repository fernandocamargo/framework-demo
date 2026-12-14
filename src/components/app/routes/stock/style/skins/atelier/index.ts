import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(24px, 3vw, 40px);
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--space-2) var(--space-4);
  }
  > header p {
    margin-block-start: var(--space-1);
  }
  > header time {
    font-size: var(--type-caption);
  }
  dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
    gap: var(--space-3);
    margin: 0;
  }
  > section {
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  > section > ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
    gap: var(--space-2);
    margin: var(--space-3) 0 0;
    padding: 0;
    list-style: none;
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
  &[aria-busy="true"] header h2 [data-placeholder-bar] {
    inline-size: min(100%, 24ch);
  }
  &[aria-busy="true"] header p [data-placeholder-bar] {
    inline-size: min(100%, 48ch);
  }
  &[aria-busy="true"] header time [data-placeholder-bar] {
    inline-size: 10ch;
  }
  &[aria-busy="true"] > section li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-block-size: 44px;
    padding: 8px var(--gutter);
  }
  &[aria-busy="true"] > section li [data-placeholder-bar]:last-child {
    inline-size: 6ch;
  }
  &[aria-busy="true"] dl > div {
    display: grid;
    gap: var(--space-2);
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  &[aria-busy="true"] dt {
    color: var(--subtle);
    font-size: var(--type-caption);
  }
  &[aria-busy="true"] dd {
    margin: 0;
    font-size: var(--type-value);
    line-height: 1.15;
  }
`;
