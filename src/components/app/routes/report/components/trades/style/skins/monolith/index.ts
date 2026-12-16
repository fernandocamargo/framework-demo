import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    max-inline-size: 100%;
    margin-inline: 0;
    padding: 0;
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface);
    box-shadow: none;
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border-block-end: 1px solid var(--border);
    background: var(--plate);
  }
  > header > h3 {
    font: 600 0.75rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  > header > a,
  > [data-trades-body] > output {
    font: 500 0.6875rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  thead th {
    padding: 8px var(--space-3);
    border-block-end: 1px solid var(--border);
    background: var(--surface-2);
    color: var(--subtle);
    font: 650 0.6875rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-align: end;
    text-transform: uppercase;
    white-space: nowrap;
  }
  thead th:nth-child(1) {
    inline-size: 26%;
    text-align: start;
  }
  thead th:nth-child(2) {
    inline-size: 14%;
  }
  thead th:nth-child(3),
  thead th:nth-child(4) {
    inline-size: 30%;
  }
  > [data-trades-body][aria-busy="true"] > svg {
    display: block;
    margin-block-start: var(--space-2);
    fill: var(--placeholder);
  }
  tbody > tr {
    clip-path: inset(0);
    transition:
      clip-path var(--sheet-in) var(--ease-arrive)
        calc(var(--row-step, 0) * var(--stagger-step)),
      background-color var(--index-out) var(--ease-leave);
    @starting-style {
      clip-path: inset(0 0 12% 0);
    }
    &:is(:hover, :focus-within) {
      background: var(--accent-soft);
      transition:
        clip-path var(--sheet-in) var(--ease-arrive)
          calc(var(--row-step, 0) * var(--stagger-step)),
        background-color var(--index-in) var(--ease-arrive);
    }
  }
  tbody > tr:nth-child(2) {
    --row-step: 1;
  }
  tbody > tr:nth-child(3) {
    --row-step: 2;
  }
  tbody > tr:nth-child(n + 4) {
    --row-step: 3;
  }
`;
