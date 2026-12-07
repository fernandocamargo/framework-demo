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
  > .react-aria-Group {
    min-inline-size: 0;
    max-inline-size: none;
    margin-inline: calc(var(--gutter) * -1);
    overflow-x: auto;
    outline-offset: -2px;
  }
  table {
    min-inline-size: 42rem;
  }
  table caption {
    padding: 32px var(--gutter) 12px;
    text-align: start;
    font: 700 var(--type-text) / var(--lh) var(--heading);
  }
  table thead th {
    padding: 8px 12px;
    border-block: 1px solid var(--line);
    text-align: end;
    white-space: nowrap;
  }
  table thead th:first-child {
    padding-inline-start: var(--gutter);
    text-align: start;
  }
  table thead th:last-child {
    padding-inline-end: var(--gutter);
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
  &:is([aria-busy="true"], :not([itemscope])) > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  &[aria-busy="true"] > header p {
    font: 400 var(--type-caption) / 16px var(--mono);
  }
  &[aria-busy="true"] > ul[aria-hidden="true"] {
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
  &:not([itemscope]) > header {
    margin-block-end: 0;
  }
  &[aria-busy="true"] > header {
    margin-block-end: 32px;
  }
  &[aria-busy="true"] > dl > div {
    display: grid;
    gap: 6px;
    padding: 14px var(--gutter) 18px;
  }
  &[aria-busy="true"] > dl > div + div {
    border-inline-start: 1px solid var(--line);
  }
  &[aria-busy="true"] dt {
    color: var(--dim);
    font: 500 var(--type-caption) / 16px var(--sans);
  }
  &[aria-busy="true"] dd {
    block-size: clamp(19.8px, 1.76vw, 26.4px);
  }
  &[aria-busy="true"] > [role="group"] {
    margin-inline: calc(var(--gutter) * -1);
    overflow: auto;
  }
  &[aria-busy="true"] tbody td {
    block-size: calc(var(--control) + 17px);
  }
  &[aria-busy="true"] > section > ul > li {
    block-size: 44px;
    border-block-end: 1px solid var(--pencil);
  }
  @media (width < 64rem) {
    &[aria-busy="true"] > dl > div {
      padding-block: 12px 14px;
      border-block-start: 1px solid var(--pencil);
    }
    &[aria-busy="true"] > dl > div:nth-child(-n + 2) {
      border-block-start: 0;
    }
    &[aria-busy="true"] > dl > div:nth-child(odd) {
      border-inline-start: 0;
    }
    &[aria-busy="true"] > dl > div:last-child {
      grid-column: 1 / -1;
    }
    &[aria-busy="true"] dd {
      block-size: 19.8px;
    }
  }
`;
