import { css } from "framework";

export default () => css`
  > div {
    padding-block: 0.75rem;
    border-block-start: 1px solid var(--border);
  }
  label {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.35rem 1rem;
    font-weight: 600;
  }
  code {
    font-size: 0.8em;
    font-weight: 400;
    color: var(--muted);
  }
  select {
    grid-column: 1 / -1;
    inline-size: 100%;
  }
  p {
    margin-block: 0.5rem;
  }
`;
