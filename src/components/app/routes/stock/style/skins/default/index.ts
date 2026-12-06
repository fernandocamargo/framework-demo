import { css } from "framework";

export default () => css`
  & {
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
  & > header time {
    font-size: 0.85rem;
  }
  dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
    gap: 0.75rem;
  }
  table {
    caption {
      padding-block-end: 0.5rem;
      color: var(--muted);
    }
    thead th {
      color: var(--muted);
      font-size: 0.8rem;
      font-weight: 600;
    }
  }
  @media (max-width: 40rem) {
  }
  section > ul {
    display: grid;
    gap: 0.35rem;
  }
  h3 {
    font-size: 1.05rem;
  }
  &[aria-busy="true"] > ul > li {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
    padding-block: 0.4rem;
  }

  table {
    th {
      padding: 0.5rem 0.6rem;
      border-block-end: 1px solid var(--border);
    }
  }
`;
