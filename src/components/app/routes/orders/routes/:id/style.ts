import { css } from "framework";

export default () => css`
  > .react-aria-Modal {
    color-scheme: light;
    color: var(--text);
  }
  .react-aria-Dialog {
    outline: none;
  }
  header,
  footer {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 1rem;
  }
  h2 {
    margin: 0;
    font-size: 1.4rem;
  }
  hgroup p {
    margin-block: 0.4rem 1rem;
    color: var(--muted);
  }
  .react-aria-Button {
    padding: 0.5rem 0.9rem;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--surface-2);
    color: var(--text);
    cursor: pointer;
  }
  a {
    color: var(--accent);
  }
  a:focus-visible,
  .react-aria-Button[data-focus-visible] {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
`;
