import { css } from "framework";

export default () => css`
  table {
    inline-size: 100%;
    min-inline-size: 28rem;
    table-layout: fixed;
    font-variant-numeric: tabular-nums;
  }
  [data-trades-body][aria-busy="true"] > output {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  [data-trades-body][aria-busy="true"] td {
    block-size: 37px;
    padding: 8px 12px;
    text-align: end;
  }
  [data-trades-body][aria-busy="true"] td:first-child {
    text-align: start;
  }
  [data-placeholder-bar] {
    display: inline-block;
    inline-size: 70%;
    block-size: 1lh;
    background: var(--interim-gradient);
    background-size: 260% 100%;
    background-position: 100% 0;
    box-shadow: var(--interim-shadow);
    border-radius: var(--interim-radius);
    animation: framework-interim-breathe 2200ms cubic-bezier(0.25, 0.1, 0.25, 1)
      infinite;
  }
  > [data-trades-body] {
    block-size: 248px;
    min-inline-size: 0;
    overflow: auto;
    scrollbar-gutter: stable;
  }
`;
