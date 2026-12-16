import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface);
    font-variant-numeric: tabular-nums;
  }
  & > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) min(42%, 11rem);
    align-items: center;
  }
  & > header p {
    min-block-size: 1lh;
  }
  & > header output {
    min-block-size: calc(2lh + 2 * var(--space-1) + 2px);
  }
  :is(output, figcaption, h4, dt) {
    font-family: var(--mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  output {
    border-radius: 0px;
    background: var(--plate);
    &::before {
      flex: none;
      border-radius: 0px;
    }
    &[data-socket="live"] {
      color: var(--accent);
    }
  }
  figure,
  section[aria-labelledby="observatory-feed"],
  > section[aria-labelledby="observatory-event"] > div,
  section[aria-labelledby="observatory-arrivals"] {
    min-inline-size: 0;
    border-radius: 0px;
    background: var(--plate);
  }
  section[aria-labelledby="observatory-arrivals"] {
    overflow-x: auto;
  }
  section[aria-labelledby="observatory-feed"] button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  figure > div {
    border: 1px solid var(--border);
    img {
      filter: var(--map-filter);
    }
    span[data-selected="true"] {
      background: var(--accent);
      outline-color: var(--surface);
    }
  }
  :is(td, th, dd) {
    overflow-wrap: anywhere;
  }
  :is([data-world-placeholder], [data-placeholder-bar]) {
    border-radius: 0px;
    background: var(--surface);
  }
  @media (width <= 40rem) {
    & > header {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
