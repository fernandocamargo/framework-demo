import { css } from "framework";

export default () => css`
  && {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    margin-block: 32px 24px;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--ink);
  }
  > h3 {
    font: 700 var(--type-text) / var(--lh) var(--heading);
  }
  > p {
    color: var(--dim);
  }
`;
