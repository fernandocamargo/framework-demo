import { css } from "framework";

export default () => css`
  &.status {
    grid-area: status;
    align-self: baseline;
    margin: 0;
    text-align: end;
  }
  @media (max-width: 40rem) {
    &.status {
      text-align: start;
    }
  }
  &.status {
    color: var(--muted);
    font-size: 0.85rem;
  }
  &.markers {
    grid-area: map;
    z-index: 1;
    pointer-events: none;
  }
  &.markers span {
    position: absolute;
    translate: -50% -50%;
    min-inline-size: 1.1rem;
    padding-inline: 0.2rem;
    border: 1px solid var(--on-accent);
    border-radius: 0.55rem;
    background: var(--accent);
    color: var(--on-accent);
    font-size: 0.65rem;
    font-weight: 650;
    font-variant-numeric: tabular-nums;
    line-height: 1.3;
    text-align: center;
    box-shadow: 0 1px 3px #0005;
  }
`;
