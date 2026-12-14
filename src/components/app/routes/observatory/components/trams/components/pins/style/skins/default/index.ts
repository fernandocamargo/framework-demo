import { css } from "framework";

export default () => css`
  /* The state of the feed. While the machine waits for positions, its mark is hatched. */
  &:is(output) {
    grid-area: status;
    display: flex;
    align-items: center;
    align-self: stretch;
    justify-self: stretch;
    gap: 8px;
    margin: 0;
    min-block-size: calc(2lh + 28px);
    padding: 14px var(--gutter);
    color: var(--dim);
    font-size: var(--type-caption);
  }
  &:is(output)::before {
    content: "";
    flex: none;
    inline-size: 10px;
    block-size: 10px;
    background: var(--ink);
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
      min-block-size: calc(2lh + 16px);
      padding-block: 4px 12px;
    }
  }
`;
