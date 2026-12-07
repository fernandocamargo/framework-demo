import { css } from "framework";

export default () => css`
  > .react-aria-Modal {
    color: var(--text);
  }
  [role="dialog"] {
    outline: none;
  }
  header,
  footer {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: var(--space-4);
  }
  h2 {
    margin: 0;
    font-size: var(--type-heading);
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: -0.2px;
  }
  hgroup p {
    margin-block: var(--space-1) var(--space-4);
    color: var(--muted);
  }
  button {
    padding: var(--space-2) 14px;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-xs);
    background: var(--surface-2);
    color: var(--text);
    cursor: pointer;
  }
  a {
    color: var(--link);
  }
  a:focus-visible,
  button[data-focus-visible] {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  > .react-aria-Modal {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  hgroup p {
    font-style: italic;
    color: var(--muted);
  }

  .react-aria-Dialog > article > header {
    padding-block-end: 0.6rem;
    border-block-end: 3px double var(--text);
  }
`;
