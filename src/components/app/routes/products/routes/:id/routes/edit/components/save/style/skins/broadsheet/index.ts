import { css } from "framework";

export default () => css`
  &.react-aria-Button[type="submit"] {
    border: 1.5px solid var(--text);
    background: transparent;
    color: var(--text);

    &[data-hovered] {
      background: var(--text);
      color: var(--surface);
    }
  }
`;
