import { css } from "framework";

export default () => css`
  & {
    display: grid;
    justify-items: start;
    gap: 8px;
    margin-block: 32px 24px;
  }
  > h2 {
    font: 700 var(--type-text) / var(--lh) var(--heading);
  }
  > p {
    color: var(--dim);
    overflow-wrap: anywhere;
  }
  > a {
    font-weight: 600;
  }
`;
