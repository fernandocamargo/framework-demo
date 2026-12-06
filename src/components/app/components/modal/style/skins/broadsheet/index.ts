import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  & {
    background: rgb(28 26 23 / 50%);
    backdrop-filter: grayscale(1);
  }
  .react-aria-Modal {
    border: 2px solid var(--text);
    border-radius: 0;
    box-shadow: 10px 10px 0 var(--text);
  }
`;
