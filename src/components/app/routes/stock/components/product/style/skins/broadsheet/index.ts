import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  & {
    break-inside: avoid;
    padding-block-end: 0.7rem;
    margin-block-end: 0.7rem;
  }
  a {
    font-weight: 600;
  }
`;
