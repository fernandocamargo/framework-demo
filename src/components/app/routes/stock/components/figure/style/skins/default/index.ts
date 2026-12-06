import { css } from "framework";

export default () => css`
  dd {
    font-size: 1.35rem;
  }
  & {
    display: grid;
    gap: 0.25rem;
    padding: 0.85rem 1rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
  }
  dt {
    color: var(--muted);
    font-size: 0.8rem;
  }
`;
