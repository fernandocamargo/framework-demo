import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-3);
    margin: 0;
    color: var(--text);
  }
  @media (min-width: 64rem) {
    &:has(> section[data-ready="true"]) {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      align-items: start;
      > figcaption {
        grid-column: 1 / -1;
      }
    }
  }
  figcaption {
    color: var(--muted);
  }
  ol {
    display: grid;
    grid-template-columns: repeat(11, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }
  &[aria-busy="true"] ol {
    min-block-size: 26rem;
  }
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
  &[aria-busy="true"] > div {
    aspect-ratio: 16 / 10;
    border: 1px solid var(--border-strong);
  }
`;
