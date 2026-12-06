import { css } from "framework";

export default () => css`
  &.react-aria-Button[type="submit"] {
    border-color: transparent;
    background: var(--accent);
    color: var(--on-accent);

    &[data-hovered] {
      background: var(--accent-hover);
    }
  }
`;
