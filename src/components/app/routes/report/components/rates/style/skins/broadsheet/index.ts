import { css } from "framework";

export default () => css`
  & {
    display: grid;
    align-content: start;
    gap: var(--space-5);
  }
  & > p {
    color: var(--muted);
    font-size: var(--type-small);
    a {
      color: var(--link);
    }
  }
  dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
    gap: var(--space-3);
    margin: 0;
    div {
      display: grid;
      gap: var(--space-1);
      padding: var(--space-4);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--surface);
    }
    dt {
      color: var(--muted);
      font-size: var(--type-small);
    }
    dd {
      margin: 0;
      font-size: var(--type-heading);
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  }
  & > .react-aria-Group > table {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
    caption {
      padding-block-end: var(--space-2);
      color: var(--muted);
      text-align: start;
    }
    th {
      padding: var(--space-2) var(--space-3);
      border-block-end: 1px solid var(--border);
      text-align: start;
    }
    thead th {
      color: var(--muted);
      font-size: var(--type-small);
      font-weight: 600;
    }
  }
  details {
    padding-block: var(--space-2);
    border-block: 1px solid var(--border);
    summary {
      min-block-size: 44px;
      padding-block: var(--space-2);
      color: var(--link);
      cursor: pointer;
      font-weight: 600;
    }
    ul {
      margin-block: var(--space-3) 0;
      padding: 0;
      list-style: none;
    }
    li + li {
      margin-block-start: var(--space-3);
    }
    p,
    span {
      color: var(--muted);
      font-size: var(--type-small);
    }
  }
  @media (max-width: 40rem) {
    & > .react-aria-Group > table {
      font-size: var(--type-small);
      th {
        padding-inline: var(--space-1);
      }
    }
  }
  section > ul {
    display: grid;
    gap: var(--space-1);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  section > ul > li {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-2);
    padding-block: var(--space-2);
    border-block-end: 1px solid var(--border);
  }
  & > h3,
  & > section[aria-labelledby="report-moves"] > h3 {
    font-size: var(--type-heading);
  }
  > p:has(> [itemprop="abstract"]) {
    display: none;
  }
  > .react-aria-Group {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow: auto;
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  dl {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem 1.5rem;
    margin: 0;
    padding-block: 0.6rem;
    border-block: 1px solid var(--text);
    div {
      display: flex;
      gap: 0.4rem;
      align-items: baseline;
    }
    dt {
      font-family: var(--sans);
      font-size: 0.7rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }
    dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }
  }
  & table {
    inline-size: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
    caption {
      font-family: var(--sans);
      font-size: 0.74rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      text-align: start;
      padding-block-end: 0.4rem;
    }
    th {
      padding: 0.4rem 0.6rem;
      border-block-end: 1px solid var(--border-strong);
      text-align: start;
    }
    thead th {
      font-family: var(--sans);
      font-size: 0.66rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      border-block-end-width: 2px;
    }
  }
  @media (max-width: 40rem) {
    & table {
      font-size: 0.8rem;
      th {
        padding-inline: 0.2rem;
      }
    }
  }
  section > ul {
    columns: 3 14rem;
    column-gap: 1.25rem;
    column-rule: 1px solid var(--text);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  section > ul {
    display: block;
  }

  section[aria-labelledby="report-moves"] > h3 {
    font-family: var(--sans);
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    padding-block-start: 0.6rem;
    border-block-start: 4px double var(--text);
  }
`;
