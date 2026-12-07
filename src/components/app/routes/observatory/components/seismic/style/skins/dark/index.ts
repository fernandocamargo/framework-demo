import { css } from "framework";

/* The seismic observatory: cells between hairlines. The world, the feed, the event in hand, and its arrivals. */
export default () => css`
  & {
    gap: 0;
    margin-inline: calc(var(--gutter) * -1);
    border-block-start: 1px solid var(--line);
  }
  & > header {
    align-items: center;
    padding: 14px var(--gutter);
  }
  & > header p {
    font-size: var(--type-caption);
    line-height: 16px;
  }
  h3 {
    font-size: var(--type-text);
  }
  h4 {
    color: var(--ink);
    font: 700 var(--type-text) / var(--lh) var(--heading);
  }
  > p,
  > [role="alert"] {
    margin: 0 var(--gutter) 24px;
  }
  /* The state of the socket: a solid mark when it is live, a hatched one while the machine connects. */
  output {
    padding: 0;
    border: 0;
    color: var(--dim);
    &::before {
      inline-size: 10px;
      block-size: 10px;
      border-radius: 0;
      outline: 1px solid var(--spot);
      background: var(--hatch) 0 0 / 200% 100%;
      animation: hatch-drift 1300ms linear infinite;
    }
    &[data-socket="live"] {
      color: var(--dim);
    }
    &[data-socket="live"]::before {
      outline: 0;
      background: var(--ink);
      animation: none;
    }
  }
  > div:has(> figure),
  > section[aria-labelledby="observatory-event"] {
    gap: 0;
    border-block-start: 1px solid var(--line);
  }
  > section[aria-labelledby="observatory-event"] {
    border-block-end: 1px solid var(--line);
  }
  figure,
  section[aria-labelledby="observatory-feed"],
  > section[aria-labelledby="observatory-event"] > div,
  section[aria-labelledby="observatory-arrivals"] {
    padding: 16px var(--gutter) 20px;
    border: 0;
    background: transparent;
  }
  section[aria-labelledby="observatory-feed"],
  section[aria-labelledby="observatory-arrivals"] {
    padding-inline: 0;
    border-inline-start: 1px solid var(--line);
  }
  section[aria-labelledby="observatory-feed"] h4,
  section[aria-labelledby="observatory-arrivals"] h4 {
    padding-inline: 16px;
  }
  figcaption {
    font: 700 var(--type-text) / var(--lh) var(--heading);
  }
  figure > div {
    border: 1px solid var(--line);
    img {
      filter: var(--map-filter);
    }
    span {
      background: var(--sheet);
    }
    span[data-selected="true"] {
      background: var(--spot);
      outline: 2px solid var(--sheet);
      outline-offset: 0;
    }
  }
  figure small {
    color: var(--dim);
  }
  a {
    color: var(--dim);
  }
  a:hover {
    color: var(--sheet);
  }
  section[aria-labelledby="observatory-feed"] ol {
    max-block-size: 19rem;
    border-block-start: 1px solid var(--line);
  }
  section[aria-labelledby="observatory-feed"] li + li {
    border-block-start: 1px solid var(--pencil);
  }
  section[aria-labelledby="observatory-feed"] button {
    min-block-size: 40px;
    padding: 6px 16px;
    font: 500 var(--type-text) / var(--lh) var(--sans);
    translate: none;
    strong {
      font: 600 13px / 1 var(--mono);
    }
    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    &:hover {
      background: var(--paper-2);
    }
    &[aria-pressed="true"],
    &[aria-pressed="true"]:hover {
      background: var(--ink);
      color: var(--sheet);
      time {
        color: inherit;
      }
    }
  }
  > section[aria-labelledby="observatory-event"] > div h5 {
    margin-block: 10px 14px;
    font: 700 24px / 1.15 var(--heading);
    letter-spacing: -0.035em;
  }
  h5 > strong {
    color: var(--ink);
    font-family: var(--mono);
    letter-spacing: -0.04em;
  }
  dt {
    font-weight: 500;
    line-height: 16px;
  }
  dd {
    font: 400 13px / var(--lh) var(--mono);
  }
  > section[aria-labelledby="observatory-event"] > div > img {
    margin-block-start: 16px;
    border: 1px solid var(--line);
    filter: var(--map-filter);
  }
  > section[aria-labelledby="observatory-event"] > div > p {
    margin-block-start: 16px;
    padding: 10px 12px;
    border: 1px dashed var(--line);
    color: var(--dim);
    font-size: var(--type-caption);
  }
  table {
    border-block-start: 1px solid var(--line);
  }
  td,
  th {
    padding: 8px 16px;
    border-block-end: 1px solid var(--pencil);
  }
  thead th {
    border-block-end-color: var(--line);
  }
  tbody th {
    color: var(--ink);
    font: 600 13px / var(--lh) var(--mono);
  }
  section[aria-labelledby="observatory-arrivals"] > p {
    padding-inline: 16px;
  }
  @media (max-width: 48rem) {
    section[aria-labelledby="observatory-feed"],
    section[aria-labelledby="observatory-arrivals"] {
      border-inline-start: 0;
      border-block-start: 1px solid var(--line);
    }
  }
  &:not([itemscope]) {
    align-content: start;
  }
  &[aria-busy="true"] {
    margin-block-start: 32px;
  }
  &[aria-busy="true"] > header {
    padding-block: 0 12px;
  }
  &[aria-busy="true"] > div[aria-hidden="true"] {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  }
  &[aria-busy="true"] figure > div {
    aspect-ratio: 2;
  }
  &[aria-busy="true"] ul {
    padding-block: 16px;
    border-inline-start: 1px solid var(--line);
  }
  &[aria-busy="true"] li {
    block-size: 40px;
    border-block-end: 1px solid var(--pencil);
  }
  @media (width < 48rem) {
    &[aria-busy="true"] > div[aria-hidden="true"] {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
