import { css } from "framework";

export default () => css`
  &:is(output) {
    grid-area: status;
    display: flex;
    align-items: center;
    align-self: stretch;
    justify-self: stretch;
    gap: var(--space-2);
    min-inline-size: 0;
    min-block-size: calc(2lh + 28px);
    margin: 0;
    padding: 14px var(--space-3);
    border-radius: 0px;
    background: var(--plate);
    outline: 1px solid var(--border);
    outline-offset: -1px;
    color: var(--subtle);
    font: 600 var(--type-caption) / 1.5 var(--mono);
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.08em;
    overflow-wrap: anywhere;
    text-transform: uppercase;
    &::before {
      content: "";
      flex: none;
      inline-size: 10px;
      block-size: 10px;
      background: var(--accent);
    }
    &[aria-busy="true"]::before {
      border: 1px solid var(--border);
      background: var(--surface);
    }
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
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface);
    color: var(--ink);
    font: 600 11px / 15px var(--mono);
    font-variant-numeric: tabular-nums;
    text-align: center;
  }
  @media (width <= 40rem) {
    &:is(output) {
      min-block-size: calc(2lh + 16px);
      padding-block: 4px 12px;
    }
  }
`;
