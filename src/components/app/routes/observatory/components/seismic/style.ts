import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: 1.25rem;
    font-variant-numeric: tabular-nums;
  }
  & > header {
    display: flex;
    flex-wrap: wrap;
    align-items: start;
    justify-content: space-between;
    gap: 0.75rem;
  }
  h3 {
    font-size: 1.15rem;
  }
  h4 {
    color: var(--muted);
    font-size: 0.85rem;
    font-weight: 600;
  }
  header p,
  p {
    color: var(--muted);
  }
  output {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
    padding: 0.35rem 0.6rem;
    border: 1px solid var(--border);
    border-radius: 1rem;
    color: var(--muted);
    font-size: 0.82rem;
    &::before {
      content: "";
      inline-size: 0.45rem;
      block-size: 0.45rem;
      border-radius: 50%;
      background: currentColor;
    }
    &[data-socket="live"] {
      color: var(--accent);
    }
  }
  .overview,
  .details {
    display: grid;
    grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
    gap: 1.1rem;
  }
  .atlas,
  .catalogue,
  .event,
  .stations {
    margin: 0;
    padding: 0.85rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
  }
  figcaption,
  .catalogue h4,
  .stations h4 {
    margin-block-end: 0.55rem;
  }
  .world {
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
      border-radius: 50%;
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
  .atlas small {
    display: block;
    margin-block-start: 0.45rem;
    color: var(--muted);
  }
  a {
    color: var(--muted);
  }
  .catalogue ol {
    max-block-size: 15rem;
    overflow-y: auto;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .catalogue button {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 0.55rem;
    inline-size: 100%;
    padding: 0.5rem 0.4rem;
    border: 0;
    border-block-start: 1px solid var(--border);
    color: inherit;
    background: transparent;
    text-align: start;
    cursor: pointer;
    span {
      min-inline-size: 0;
    }
    time {
      font-size: 0.8rem;
    }
    &[aria-pressed="true"] {
      color: var(--accent);
      background: var(--surface-2);
    }
  }
  .catalogue button span,
  .event h5 {
    text-transform: capitalize;
  }
  .event h5 {
    margin-block: 0.3rem;
    font-size: 1.25rem;
  }
  .magnitude {
    color: var(--accent);
  }
  dl {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
    gap: 0.65rem;
  }
  dt {
    color: var(--muted);
    font-size: 0.78rem;
  }
  dd {
    margin: 0;
  }
  .satellite {
    display: block;
    inline-size: 100%;
    block-size: auto;
    border-radius: var(--radius-s);
  }
  .key {
    margin-block: 0.65rem 0;
    font-size: 0.85rem;
  }
  table {
    inline-size: 100%;
    border-collapse: collapse;
    text-align: start;
  }
  td,
  th {
    padding-block: 0.35rem;
    border-block-end: 1px solid var(--border);
    text-align: start;
  }
  @media (max-width: 48rem) {
    .overview,
    .details {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
