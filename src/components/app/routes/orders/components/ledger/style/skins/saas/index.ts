import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-3);
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  > header output {
    color: var(--subtle);
    font-size: var(--type-small);
  }
  ul[aria-label] {
    display: grid;
    margin: 0;
    padding: 0;
    border-block-start: 1px solid var(--border);
    list-style: none;
  }
  nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--space-3);
  }
  [data-disabled] {
    color: var(--muted);
    cursor: default;
  }
`;
