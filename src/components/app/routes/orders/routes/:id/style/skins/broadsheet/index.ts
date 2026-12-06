import { css } from "framework";

export default () => css`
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
