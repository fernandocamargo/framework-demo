import { css } from "framework";

export default () => css`
  & {
    font-variant-numeric: tabular-nums;
    animation: table-row-arrive var(--door-in, 180ms)
      var(--ease-arrive, cubic-bezier(0.16, 1, 0.3, 1))
      calc(var(--stagger, 0) * var(--stagger-step, 28ms)) backwards;
  }
  &:nth-child(2) {
    --stagger: 1;
  }
  &:nth-child(3) {
    --stagger: 2;
  }
  &:nth-child(4) {
    --stagger: 3;
  }
  &:nth-child(5) {
    --stagger: 4;
  }
  &:nth-child(6) {
    --stagger: 5;
  }
  &:nth-child(7) {
    --stagger: 6;
  }
  &:nth-child(8) {
    --stagger: 7;
  }
  &:nth-child(9) {
    --stagger: 8;
  }
  &:nth-child(10) {
    --stagger: 9;
  }
  &:nth-child(11) {
    --stagger: 10;
  }
  &:nth-child(n + 12) {
    --stagger: 11;
  }

  th,
  td {
    text-align: start;
  }
  @media (max-width: 40rem) {
    th,
    td {
      padding-inline: var(--space-1);
    }
  }
`;
