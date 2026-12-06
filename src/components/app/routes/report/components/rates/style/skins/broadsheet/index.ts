import { css } from "framework";

export default () => css`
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
  & > table {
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
    & > table {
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
