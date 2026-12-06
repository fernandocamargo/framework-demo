import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  & {
    gap: 1.25rem;
  }
  & > header {
    display: grid;
    gap: 0.5rem;
    padding-block-start: 0.6rem;
    border-block-start: 5px solid var(--text);
  }
  & > header h2 {
    font-family: var(--serif);
    font-size: clamp(2.2rem, 6vw, 4.2rem);
    font-weight: 400;
    line-height: 1;
    letter-spacing: -0.01em;
  }
  & > header p {
    padding-block-end: 0.6rem;
    border-block-end: 1px solid var(--text);
    font-style: italic;
    font-size: 1.15rem;
  }
  & > header time {
    font-family: var(--sans);
    font-size: 0.7rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  dl {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem 1.5rem;
    padding-block: 0.6rem;
    border-block: 1px solid var(--text);
  }
  table {
    caption {
      font-family: var(--sans);
      font-size: 0.74rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      padding-block-end: 0.4rem;
    }
    thead th {
      font-family: var(--sans);
      font-size: 0.66rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      border-block-end-width: 2px;
    }
  }
  section > h3 {
    font-family: var(--sans);
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    padding-block-start: 0.6rem;
    border-block-start: 4px double var(--text);
  }
  section > ul {
    columns: 3 14rem;
    column-gap: 1.25rem;
    column-rule: 1px solid var(--text);
  }
  &[aria-busy="true"] > ul > li {
    break-inside: avoid;
    padding-block-end: 0.7rem;
    margin-block-end: 0.7rem;
  }

  table {
    th {
      padding: 0.4rem 0.6rem;
      border-block-end: 1px solid var(--border-strong);
    }
  }
`;
