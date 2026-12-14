import { css } from "framework";

/* The stock report: a statement, a strip of figures, a ruled table, and the list of what runs out. */
export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0;
  }
  > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 12px 24px;
    margin-block-end: 32px;
  }
  > header hgroup {
    display: grid;
    gap: 12px;
  }
  > header p {
    max-inline-size: 64ch;
  }
  > header time {
    font-size: var(--type-caption);
    line-height: 16px;
    white-space: nowrap;
  }
  /* The figures stand in cells between hairlines, from one construction line to the other. */
  dl {
    display: grid;
    grid-template-columns: repeat(5, minmax(max-content, 1fr));
    margin: 0 calc(var(--gutter) * -1);
    border-block: 1px solid var(--line);
  }
  > section > h3 {
    padding-block: 32px 12px;
  }
  > section > ul {
    display: grid;
    margin: 0 calc(var(--gutter) * -1);
    padding: 0;
    list-style: none;
    border-block: 1px solid var(--line);
  }
  /* Reading, or failed: the head of the sheet and what follows it. */
  &:has(> [role="alert"]) > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  &[aria-busy="true"]:not([inert]) > header p {
    font: 400 var(--type-caption) / 16px var(--mono);
  }
  &[aria-busy="true"]:not([inert]) > ul[aria-hidden="true"] {
    margin-inline: calc(var(--gutter) * -1);
  }
  @media (width < 64rem) {
    > header {
      grid-template-columns: minmax(0, 1fr);
    }
    dl {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
  }
  &:has(> [role="alert"]) > header {
    margin-block-end: 0;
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
    gap: 6px;
    min-inline-size: 0;
    padding: 14px var(--gutter) 18px;
  }
  &[aria-busy="true"] dl > div + div {
    border-inline-start: 1px solid var(--line);
  }
  &[aria-busy="true"] dt {
    color: var(--dim);
    font: 500 var(--type-caption) / 16px var(--sans);
  }
  &[aria-busy="true"] dd {
    margin: 0;
    font-size: clamp(18px, 1.6vw, 24px);
    line-height: 1.1;
  }
  @media (width < 64rem) {
    &[aria-busy="true"] dl > div {
      padding-block: 12px 14px;
      border-block-start: 1px solid var(--pencil);
    }
    &[aria-busy="true"] dl > div:nth-child(-n + 2) {
      border-block-start: 0;
    }
    &[aria-busy="true"] dl > div:nth-child(odd) {
      border-inline-start: 0;
    }
    &[aria-busy="true"] dl > div:last-child {
      grid-column: 1 / -1;
    }
    &[aria-busy="true"] dd {
      font-size: 18px;
    }
  }
`;
