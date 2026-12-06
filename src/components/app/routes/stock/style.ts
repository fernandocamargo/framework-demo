import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  & > header time {
    color: var(--muted);
  }
  dl {
    margin: 0;
  }
  table {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
    caption {
      text-align: start;
    }
  }
  @media (max-width: 40rem) {
    table {
      font-size: 0.8rem;
    }
  }
  section > ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  &[aria-busy="true"] > ul > li {
    border-block-end: 1px solid var(--border);
  }

  table {
    th {
      text-align: start;
    }
  }

  @media (max-width: 40rem) {
    table {
      th {
        padding-inline: 0.2rem;
      }
    }
  }
`;
