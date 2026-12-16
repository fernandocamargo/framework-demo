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
    grid-template-columns: minmax(0, 1fr);
    gap: 1px;
    border: 1px solid var(--border);
    background: var(--border);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  @media (width >= 52rem) {
    > ul[aria-label] {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  > section[aria-label] {
    display: grid;
    justify-items: start;
    gap: var(--space-2);
    padding: var(--space-5);
    border: 1px solid var(--border);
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
