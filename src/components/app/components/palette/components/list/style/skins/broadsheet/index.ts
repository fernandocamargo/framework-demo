import { css } from "framework";

export default () => css`
  & {
    border: 0;
    border-radius: inherit;
    background: inherit;
    padding: var(--space-4);
  }
  > header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-4);
    margin-block-end: var(--space-4);
  }
  h2 {
    margin: 0;
    font-size: var(--type-heading);
    font-weight: 500;
  }
  input {
    inline-size: 100%;
    padding: var(--space-2) var(--space-3);
    font: inherit;
    margin-block-end: var(--space-3);
  }
  ul {
    list-style: none;
    padding: 0;
  }
`;
