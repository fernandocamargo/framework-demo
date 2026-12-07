import { css } from "framework";

export default () => css`
  & {
    padding: var(--space-4);
    border: 0;
    border-radius: inherit;
    background: inherit;
  }
  h2 {
    font-size: var(--type-panel, var(--type-heading));
    font-weight: var(--weight-panel, 500);
    line-height: var(--lh, 1.4);
    letter-spacing: var(--tracking-panel, normal);
  }
  & > header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-4);
    margin-block-end: var(--space-4);
  }
`;
