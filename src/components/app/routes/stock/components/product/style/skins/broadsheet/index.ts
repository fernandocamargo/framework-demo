import { css } from "framework";

export default () => css`
  [itemprop="offers"] {
    display: flex;
    gap: var(--space-2);
    color: var(--muted);
    font-size: var(--type-small);
  }
  & {
    border-block-end: 1px solid var(--border);
  }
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
