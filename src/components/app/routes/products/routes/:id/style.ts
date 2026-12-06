import { css } from "framework";

export default () => css`
  .react-aria-Dialog > button {
    position: absolute;
    inset-block-start: 1rem;
    inset-inline-end: 1rem;
  }
  .react-aria-Dialog > header > h2,
  article[aria-busy="true"] > header > h2 {
    font-size: 1.5rem;
    letter-spacing: -0.02em;
  }
  article[aria-busy="true"] > div {
    block-size: 12rem;
    border-radius: var(--radius-s);
    background: var(--surface-2);
  }
`;
