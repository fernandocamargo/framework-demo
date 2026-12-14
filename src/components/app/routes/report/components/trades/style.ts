import { css } from "framework";

export default () => css`
  table {
    inline-size: 100%;
    table-layout: fixed;
    font-variant-numeric: tabular-nums;
  }
  > [data-trades-body] {
    block-size: 248px;
    min-inline-size: 0;
    overflow: auto;
    scrollbar-gutter: stable;
  }
`;
