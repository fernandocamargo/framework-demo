import { css } from "framework";

export default () => css`
  & {
    display: grid;
    align-content: start;
    gap: 1.5rem;
    min-block-size: 100vh;
  }
  & > .source {
    color: var(--muted);
    font-size: 0.85rem;
    a {
      color: var(--accent);
    }
  }
  dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
    gap: 0.75rem;
    margin: 0;
    div {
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
    dd {
      margin: 0;
      font-size: 1.35rem;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  }
  & > table {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
    caption {
      padding-block-end: 0.5rem;
      color: var(--muted);
      text-align: start;
    }
    th {
      padding: 0.5rem 0.6rem;
      border-block-end: 1px solid var(--border);
      text-align: start;
    }
    thead th {
      color: var(--muted);
      font-size: 0.8rem;
      font-weight: 600;
    }
  }
  .places {
    padding-block: 0.65rem;
    border-block: 1px solid var(--border);
    summary {
      color: var(--accent);
      cursor: pointer;
      font-weight: 600;
    }
    ul {
      margin-block: 0.75rem 0;
      padding: 0;
      list-style: none;
    }
    li + li {
      margin-block-start: 0.75rem;
    }
    p,
    span {
      color: var(--muted);
      font-size: 0.9rem;
    }
  }
  @media (max-width: 40rem) {
    & > table {
      font-size: 0.8rem;
      th {
        padding-inline: 0.2rem;
      }
    }
  }
  section > ul {
    display: grid;
    gap: 0.35rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  section > ul > li {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
    padding-block: 0.4rem;
    border-block-end: 1px solid var(--border);
  }
  & > h3,
  & > section[aria-labelledby="report-moves"] > h3 {
    font-size: 1.05rem;
  }
`;
