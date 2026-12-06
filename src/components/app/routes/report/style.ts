import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: 1.5rem;
  }
  & > header hgroup {
    display: grid;
    gap: 0.35rem;
    h2 {
      font-size: 1.45rem;
    }
    p {
      color: var(--muted);
    }
  }
  & > header .source {
    margin-block-start: 0.5rem;
    color: var(--muted);
    font-size: 0.85rem;
    a {
      color: var(--accent);
    }
  }
`;
