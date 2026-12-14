import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    overflow-anchor: none;
    gap: var(--space-4);
  }
  > ul[aria-label] {
    display: grid;
    gap: var(--space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  > section[aria-label] {
    display: grid;
    justify-items: start;
    gap: var(--space-2);
    padding: var(--space-5);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
  }
  > nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: var(--space-3);
    color: var(--subtle);
    > a {
      padding: var(--space-2);
    }
    > [aria-disabled="true"] {
      color: var(--muted);
    }
  }
`;
