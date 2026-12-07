import { css } from "framework";

export default () => css`
  /* The state of the feed. While the machine waits for positions, its mark is hatched. */
  &:is(output) {
    grid-area: status;
    display: flex;
    align-items: center;
    align-self: center;
    gap: 8px;
    margin: 0;
    padding: 14px var(--gutter);
    color: var(--dim);
    font: 500 var(--type-caption) / 16px var(--sans);
  }
  &:is(output)::before {
    content: "";
    flex: none;
    inline-size: 8px;
    block-size: 8px;
    background: var(--ink);
  }
  &:is(output)[aria-busy="true"] {
    animation: wait-enter 1ms steps(1, end) var(--patience) backwards;
  }
  &:is(output)[aria-busy="true"]::before {
    outline: 1px solid var(--spot);
    background: var(--hatch) 0 0 / 200% 100%;
    animation: hatch-drift 1300ms linear infinite;
  }
  &[aria-hidden="true"] {
    grid-area: map;
    position: relative;
    z-index: 1;
    overflow: hidden;
    pointer-events: none;
  }
  &[aria-hidden="true"] span {
    position: absolute;
    translate: -50% -50%;
    min-inline-size: 18px;
    padding-inline: 3px;
    border: 1px solid var(--ink);
    background: var(--sheet);
    color: var(--ink);
    font: 600 11px / 15px var(--mono);
    font-variant-numeric: tabular-nums;
    text-align: center;
  }
  @media (max-width: 40rem) {
    &:is(output) {
      padding-block: 4px 12px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    &:is(output)[aria-busy="true"] {
      animation: wait-enter 1ms steps(1, end) var(--patience) backwards !important;
    }
  }
`;
