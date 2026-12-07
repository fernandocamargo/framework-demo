import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0;
  }
  > h3 {
    font: 700 24px / 1.15 var(--heading);
    letter-spacing: -0.035em;
  }
  > p:not(:first-of-type) {
    display: none;
  }
  > p:first-of-type {
    max-inline-size: 96ch;
    margin-block: 10px 32px;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 18px;
  }
  > p:first-of-type > [itemprop="abstract"] {
    display: none;
  }
  > p:first-of-type :is(a, time) {
    color: inherit;
  }
  > p:first-of-type a:hover {
    color: var(--sheet);
  }
  /* The two figures that the statement rests on, in cells between hairlines. */
  dl {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin: 0 calc(var(--gutter) * -1);
    border-block: 1px solid var(--line);
    > div {
      display: grid;
      gap: 6px;
      min-inline-size: 0;
      padding: 14px var(--gutter) 18px;
    }
    > div:nth-child(-n + 3) {
      display: none;
    }
    > div:nth-child(5) {
      border-inline-start: 1px solid var(--line);
    }
    dt {
      color: var(--dim);
      font: 500 var(--type-caption) / 16px var(--sans);
    }
    dd {
      margin: 0;
      font-size: 26px;
      font-weight: 600;
      line-height: 1;
      letter-spacing: -0.04em;
    }
    dd > data {
      font-size: 1em;
      letter-spacing: inherit;
    }
  }
  > button {
    justify-self: start;
    margin-block-start: 20px;
  }
  > .react-aria-Group {
    min-inline-size: 0;
    margin-inline: calc(var(--gutter) * -1);
    overflow-x: auto;
    outline-offset: -2px;
  }
  table {
    min-inline-size: 42rem;
  }
  table caption {
    padding: 32px var(--gutter) 12px;
    text-align: start;
    font: 700 var(--type-text) / var(--lh) var(--heading);
  }
  table thead th {
    padding: 8px 12px;
    border-block: 1px solid var(--line);
    text-align: end;
    white-space: nowrap;
  }
  table thead th:first-child {
    padding-inline-start: var(--gutter);
    text-align: start;
  }
  table thead th:last-child {
    padding-inline-end: var(--gutter);
  }
  /* Where currencies are listed: a row that opens. */
  details {
    margin: 32px calc(var(--gutter) * -1) 0;
    border-block: 1px solid var(--line);
  }
  summary {
    display: flex;
    align-items: center;
    gap: 10px;
    min-block-size: 44px;
    padding-inline: var(--gutter);
    font-weight: 700;
    cursor: pointer;
    list-style: none;
    transition: background-color var(--touch) linear;
    &::-webkit-details-marker {
      display: none;
    }
    &::before {
      content: "+";
      inline-size: 1ch;
      font: 400 15px / 1 var(--mono);
    }
    &:hover {
      background: var(--paper-2);
    }
  }
  details[open] > summary {
    border-block-end: 1px solid var(--line);
  }
  details[open] > summary::before {
    content: "−";
  }
  details > ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }
  details > ul > li {
    padding: 10px var(--gutter);
    border-block-end: 1px solid var(--pencil);
    font-size: var(--type-caption);
    line-height: 18px;
    > strong {
      font: 600 var(--type-caption) / 18px var(--mono);
    }
    > span,
    > p {
      color: var(--dim);
    }
  }
  > section[aria-labelledby="report-moves"] > h3 {
    padding-block: 32px 12px;
  }
  > section[aria-labelledby="report-moves"] > ul {
    margin: 0 calc(var(--gutter) * -1);
    padding: 0;
    list-style: none;
    border-block: 1px solid var(--line);
  }
  > section[aria-labelledby="report-moves"] > ul > li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-block-size: 44px;
    padding: 8px var(--gutter);
    font-weight: 600;
    & + li {
      border-block-start: 1px solid var(--pencil);
    }
    > span {
      font-family: var(--mono);
      font-size: 13px;
    }
    > data {
      font-weight: 400;
    }
  }
  /* Reading: the sheet is ruled and nothing is entered. */
  &[aria-busy="true"] > output {
    color: var(--dim);
    font-size: var(--type-caption);
  }
  &[aria-busy="true"] > ul[aria-hidden="true"] {
    margin: 32px calc(var(--gutter) * -1) 0;
  }
  @media (width < 48rem) {
    dl dd {
      font-size: 22px;
    }
  }
  &:not([itemscope]) {
    align-content: start;
  }
  > [role="group"] {
    margin-inline: calc(var(--gutter) * -1);
    overflow: auto;
  }
  &[aria-busy="true"] tbody td {
    block-size: 49px;
  }
`;
