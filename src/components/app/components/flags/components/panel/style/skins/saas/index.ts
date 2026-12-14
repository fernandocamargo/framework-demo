import { css } from "framework";

export default () => css`
  & {
    padding: var(--space-4);
    border-radius: var(--radius-l);
    background: var(--surface);
    color: var(--text);
    box-shadow: var(--shadow);
  }
  & > header {
    align-items: center;
    padding-block-end: var(--space-3);
    border-block-end: 1px solid var(--border);
  }
  & > header > button {
    inline-size: var(--control);
    padding: 0;
    font-size: 0;
    > span[aria-hidden="true"] {
      font-size: 20px;
    }
  }
`;
