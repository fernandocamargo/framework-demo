import { css } from "framework";

export default () => css`
  & {
    border: 2px solid var(--text);
    border-inline-start: 6px solid var(--danger);
    border-radius: 0;
    box-shadow: 6px 6px 0 var(--text);
    font-family: var(--serif);
  }
`;
