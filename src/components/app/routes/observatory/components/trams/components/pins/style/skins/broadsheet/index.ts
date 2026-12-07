import { css } from "framework";

export default () => css`
  &:is(output) {
    grid-area: status;
    align-self: baseline;
    margin: 0;
    text-align: end;
  }
  @media (max-width: 40rem) {
    &:is(output) {
      text-align: start;
    }
  }
  &:is(output) {
    color: var(--muted);
    font-size: var(--type-small);
  }
  &[aria-hidden="true"] {
    grid-area: map;
    z-index: 1;
    pointer-events: none;
  }
  &[aria-hidden="true"] span {
    position: absolute;
    translate: -50% -50%;
    min-inline-size: 1.1rem;
    padding-inline: var(--space-1);
    border: 1px solid var(--on-accent);
    border-radius: var(--radius-xs);
    background: var(--accent);
    color: var(--on-accent);
    font-size: var(--type-caption);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    line-height: 1.3;
    text-align: center;
    box-shadow: var(--shadow);
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }
`;
