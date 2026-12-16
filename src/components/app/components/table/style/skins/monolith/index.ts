import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    max-inline-size: 100%;
    margin-inline: 0;
    overflow-x: auto;
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface);
    box-shadow: none;
    outline-offset: -2px;
  }
  > table {
    min-inline-size: 36rem;
  }
  caption {
    padding: var(--space-3) var(--space-4);
    border-block-end: 1px solid var(--border);
    background: var(--plate);
    color: var(--text);
    font: 600 0.75rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-align: start;
    text-transform: uppercase;
  }
  thead th {
    padding: 9px var(--space-3);
    border-block-end: 1px solid var(--border);
    background: var(--surface-2);
    color: var(--subtle);
    font: 650 0.6875rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-align: end;
    text-transform: uppercase;
    white-space: nowrap;
    &:first-child {
      text-align: start;
    }
  }
  tbody > tr {
    position: relative;
    clip-path: inset(0);
    transition:
      clip-path var(--sheet-in) var(--ease-arrive)
        calc(var(--row-step, 0) * var(--stagger-step)),
      background-color var(--touch) var(--ease);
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
    &:is(:hover, :focus-within) {
      background: var(--surface-2);
    }
    &:last-child > :is(th, td) {
      border-block-end: 0;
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
