import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(24px, 3vw, 40px);
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--space-2) var(--space-4);
    padding-block-end: var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  > header p {
    margin-block-start: var(--space-1);
  }
  > header > .source {
    font-size: var(--type-caption);
  }
`;
