import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    inline-size: 100%;
    aspect-ratio: 16 / 10;
    max-block-size: 24rem;
    overflow: hidden;
    border: 1px solid var(--line);
  }
  a[aria-label] {
    display: block;
    box-sizing: border-box;
    border: 1px solid var(--sheet);
    border-radius: var(--radius-full);
    background: var(--ink);
    opacity: 1;
    cursor: pointer;
  }
  a[aria-label][aria-current="true"] {
    border: 3px solid var(--ink);
    background: var(--spot);
  }
  @media (pointer: coarse) {
    a[aria-label] {
      min-inline-size: 44px;
      min-block-size: 44px;
    }
  }
`;
