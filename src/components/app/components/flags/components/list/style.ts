import { css } from "framework";

export default () => css`
  &[aria-busy="true"] select {
    cursor: progress;
    opacity: 0.75;
  }
  > div {
    padding-block: var(--space-3);
    border-block-start: 1px solid var(--border);
  }
  label {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: var(--space-1) var(--space-4);
    font-weight: 500;
    font-size: var(--type-small);
  }
  code {
    font-size: var(--type-mono);
    font-weight: 400;
    color: var(--muted);
  }
  select {
    grid-column: 1 / -1;
    inline-size: 100%;
  }
  p {
    margin-block: var(--space-2);
  }
`;
