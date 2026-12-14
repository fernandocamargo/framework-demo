import { css } from "framework";

export default () => css`
  & {
    flex: 1;
    min-inline-size: max-content;
  }
  button {
    inline-size: 100%;
    min-block-size: var(--segment);
    border-color: transparent;
    border-radius: var(--radius-s);
    background: transparent;
    color: var(--subtle);
    &:is(:hover, [data-hovered]) {
      color: var(--text);
    }
    &[aria-pressed="true"] {
      border-color: var(--border);
      background: var(--surface);
      color: var(--link);
      box-shadow: var(--shadow-card);
    }
    &[aria-pressed="true"]:focus-visible {
      box-shadow: var(--ring);
    }
  }
`;
