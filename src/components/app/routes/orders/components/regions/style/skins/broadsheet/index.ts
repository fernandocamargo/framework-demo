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
    accent-color: var(--muted);
  }
  figcaption {
    font-family: var(--serif);
    font-style: italic;
    font-size: 0.92rem;
  }
  ol {
    grid-template-rows: repeat(8, minmax(3.2rem, auto));
    gap: 0;
    border-block-start: 1px solid var(--text);
    border-inline-start: 1px solid var(--text);
  }
  &[aria-busy="true"] ol {
    background: var(--placeholder);
  }
`;
