import { css } from "framework";

export default () => css`
  & {
    padding: var(--space-3);
    border: 0;
    background: transparent;
    box-shadow: none;
  }
  > header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    margin-block-end: var(--space-3);
  }
  h2 {
    font-size: var(--type-panel);
  }
  header > button {
    inline-size: var(--control);
    padding: 0;
    font-size: 0;
    > span[aria-hidden="true"] {
      font-size: 20px;
    }
  }
  input {
    inline-size: 100%;
    min-block-size: 44px;
    margin-block-end: var(--space-2);
    border-radius: var(--radius);
    background: var(--bg);
    font-size: 16px;
  }
  ul {
    padding: 0;
    list-style: none;
  }
  > p {
    padding: var(--space-2);
    color: var(--subtle);
  }
`;
