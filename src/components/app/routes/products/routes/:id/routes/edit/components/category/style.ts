import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: 0.35rem;
  }
  select {
    inline-size: 100%;
    padding: 0.65rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: inherit;
    font: inherit;
  }
`;
