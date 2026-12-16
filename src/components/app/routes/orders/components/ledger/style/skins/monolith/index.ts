import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0;
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface);
    font-variant-numeric: tabular-nums;
  }
  > header {
    padding: var(--space-3);
    border-block-end: 1px solid var(--border);
    background: var(--plate);
  }
  > header,
  nav > span {
    color: var(--subtle);
    font: 600 var(--type-caption) / 1.5 var(--mono);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  > ul {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  > ul > li[itemscope] {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: var(--space-1) var(--space-3);
    min-inline-size: 0;
    padding: var(--space-2) var(--space-3);
    border-radius: 0px;
    overflow-wrap: anywhere;
  }
  > section[aria-label],
  nav {
    padding: var(--space-3);
  }
  nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    border-block-start: 1px solid var(--border);
  }
  [data-disabled] {
    color: var(--muted);
    cursor: default;
  }
  @media (width >= 48rem) {
    > ul > li[itemscope] {
      grid-template-columns:
        minmax(max-content, 0.85fr) minmax(0, 1fr) minmax(0, 1.35fr)
        minmax(max-content, 0.65fr) minmax(max-content, 0.85fr);
    }
  }
`;
