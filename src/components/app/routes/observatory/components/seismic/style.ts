import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-4);
    font-variant-numeric: tabular-nums;
  }
  & > header {
    display: flex;
    flex-wrap: wrap;
    align-items: start;
    justify-content: space-between;
    gap: var(--space-3);
  }
  h3 {
    font-size: var(--type-heading);
  }
  h4 {
    color: var(--muted);
    font-size: var(--type-small);
    font-weight: 600;
  }
  header p,
  p {
    color: var(--muted);
  }
  output {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-1) var(--space-2);
    border: 1px solid var(--border);
    border-radius: var(--radius-s);
    color: var(--muted);
    font-size: var(--type-caption);
    &::before {
      content: "";
      inline-size: 0.45rem;
      block-size: 0.45rem;
      border-radius: var(--radius-full);
      background: currentColor;
    }
    &[data-socket="live"] {
      color: var(--link);
    }
  }
  > div:has(> figure),
  > section[aria-labelledby="observatory-event"] {
    display: grid;
    grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
    gap: var(--space-4);
  }
  figure,
  section[aria-labelledby="observatory-feed"],
  > section[aria-labelledby="observatory-event"] > div,
  section[aria-labelledby="observatory-arrivals"] {
    margin: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
  }
  figcaption,
  section[aria-labelledby="observatory-feed"] h4,
  section[aria-labelledby="observatory-arrivals"] h4 {
    margin-block-end: var(--space-2);
  }
  figure > div {
    position: relative;
    overflow: hidden;
    img {
      display: block;
      inline-size: 100%;
      block-size: auto;
    }
    span {
      position: absolute;
      inline-size: 0.35rem;
      block-size: 0.35rem;
      border-radius: var(--radius-full);
      background: var(--accent-hover);
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    span[data-selected="true"] {
      inline-size: 0.6rem;
      block-size: 0.6rem;
      z-index: 1;
      background: var(--warn-soft);
      outline: 2px solid var(--warn);
      outline-offset: 3px;
    }
  }
  figure small {
    display: block;
    margin-block-start: var(--space-2);
    color: var(--muted);
  }
  a {
    color: var(--muted);
  }
  section[aria-labelledby="observatory-feed"] {
    --seismic-feed-size: 15rem;
    display: grid;
    grid-template-rows: auto var(--seismic-feed-size);
    align-content: start;
  }
  section[aria-labelledby="observatory-feed"] ol {
    scrollbar-gutter: stable;
    overflow-y: auto;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  section[aria-labelledby="observatory-feed"] li + li {
    border-block-start: 1px solid var(--border);
  }
  section[aria-labelledby="observatory-feed"] button {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: baseline;
    gap: var(--space-2);
    inline-size: 100%;
    padding: var(--space-2);
    border: 0;
    color: inherit;
    background: transparent;
    text-align: start;
    cursor: pointer;
    span {
      min-inline-size: 0;
    }
    time {
      font-size: var(--type-small);
    }
    &[aria-pressed="true"] {
      color: var(--on-accent);
      background: var(--accent);
      time {
        color: inherit;
      }
      &:hover {
        color: var(--on-accent-hover);
        background: var(--accent-hover);
        time {
          color: inherit;
        }
      }
    }
  }
  section[aria-labelledby="observatory-feed"] button span,
  > section[aria-labelledby="observatory-event"] > div h5 {
    text-transform: capitalize;
  }
  > section[aria-labelledby="observatory-event"] > div h5 {
    margin-block: var(--space-1);
    font-size: var(--type-heading);
  }
  h5 > strong {
    color: var(--link);
  }
  dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
    gap: var(--space-3);
  }
  dt {
    color: var(--muted);
    font-size: var(--type-caption);
  }
  dd {
    margin: 0;
  }
  > section[aria-labelledby="observatory-event"] > div > img {
    display: block;
    inline-size: 100%;
    block-size: auto;
    border-radius: var(--radius-s);
  }
  > section[aria-labelledby="observatory-event"] > div > p {
    margin-block: var(--space-2) 0;
    font-size: var(--type-small);
  }
  table {
    inline-size: 100%;
    border-collapse: collapse;
    text-align: start;
  }
  td,
  th {
    padding: var(--space-2) var(--space-3);
    border-block-end: 1px solid var(--border);
    text-align: start;
  }
  @media (max-width: 48rem) {
    > div:has(> figure),
    > section[aria-labelledby="observatory-event"] {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  [data-world-placeholder] {
    aspect-ratio: 2 / 1;
    background: var(--placeholder);
  }
  [data-placeholder-bar] {
    display: inline-block;
    inline-size: 70%;
    block-size: 1lh;
    background: linear-gradient(
      90deg,
      var(--placeholder),
      color-mix(in srgb, var(--placeholder) 85%, var(--ink) 15%),
      var(--placeholder)
    );
    background-size: 200% 100%;
    border-radius: var(--interim-radius);
    animation: framework-interim-breathe 2.2s linear infinite;
  }
  ol > li:has([data-placeholder-bar]) {
    min-block-size: 40px;
    padding: 8px;
  }
`;
