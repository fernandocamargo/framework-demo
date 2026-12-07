import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-1);
  }
  select {
    inline-size: 100%;
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: inherit;
    font: inherit;
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }
  &[aria-busy="true"] > output {
    display: none;
  }
`;
