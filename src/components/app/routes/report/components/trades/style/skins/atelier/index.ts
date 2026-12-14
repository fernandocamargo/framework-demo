import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-2);
    margin-block-end: var(--space-3);
  }
  > header > a,
  > [data-trades-body] > output {
    font-size: var(--type-caption);
  }
  thead th {
    white-space: nowrap;
    background: var(--surface-2);
    color: var(--subtle);
    font-size: 11px;
    font-family: var(--mono);
    letter-spacing: 0.08em;
    padding-inline: var(--space-2);
    text-transform: uppercase;
  }
  > [data-trades-body][aria-busy="true"] > svg {
    display: block;
    margin-block-start: var(--space-2);
    fill: var(--placeholder);
  }
  tbody > tr {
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
