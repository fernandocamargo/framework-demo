import { css } from "framework";

export default () => css`
  & {
    padding: 0;
    border: 0;
    border-radius: 0px;
    background: transparent;
    box-shadow: none;
    outline: none;
  }
  > header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    padding: var(--space-3) var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  h2 {
    font-family: var(--heading);
    font-size: var(--type-panel);
    font-weight: var(--weight-panel);
    letter-spacing: var(--tracking-panel);
  }
  header > button {
    flex: none;
    gap: 0;
    inline-size: var(--control);
    padding: 0;
    border-radius: 0px;
    font-size: 0;
    > span[aria-hidden="true"] {
      display: inline-block;
      font-size: 20px;
      line-height: 1;
    }
  }
  input {
    inline-size: 100%;
    min-block-size: 48px;
    padding: 8px var(--space-4);
    border: 0;
    border-block-end: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface);
    color: var(--text);
    box-shadow: none;
    font-size: 16px;
    outline: none;
    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: -2px;
    }
  }
  ul,
  .react-aria-Menu {
    margin: 0;
    padding: 0;
    list-style: none;
    outline: none;
  }
  > p {
    padding: var(--space-3) var(--space-4);
    color: var(--subtle);
  }
`;
