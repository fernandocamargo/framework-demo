import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-5);
    min-inline-size: 0;
  }
  > h2 {
    padding-block-end: var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  &[aria-busy="true"] > p {
    color: var(--subtle);
  }
`;
