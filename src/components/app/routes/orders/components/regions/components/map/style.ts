import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    inline-size: 100%;
    aspect-ratio: 16 / 10;
    max-block-size: 24rem;
    overflow: hidden;
  }
  &[data-ready="false"] {
    block-size: 0;
    visibility: hidden;
    border: 0;
  }
  .circle {
    display: block;
    box-sizing: border-box;
    border: 1px solid var(--text);
    border-radius: 50%;
    background: var(--accent);
    opacity: 0.7;
    cursor: pointer;
  }
  .circle[aria-current="true"] {
    border-width: 3px;
  }
`;
