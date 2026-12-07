import { css } from "framework";

export default () => css`
  & {
    grid-area: map;
    position: relative;
    overflow: hidden;
    border-block: 1px solid var(--line);
    background: var(--paper-2);
  }
  img {
    display: block;
    inline-size: 100%;
    block-size: auto;
    max-inline-size: none;
    filter: var(--map-filter);
  }
`;
