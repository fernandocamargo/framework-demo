import { css } from "framework";

export default () => css`
  [itemprop="offers"] {
    display: flex;
    gap: 0.5rem;
    color: var(--muted);
    font-size: 0.9rem;
  }
  & {
    border-block-end: 1px solid var(--border);
  }
`;
