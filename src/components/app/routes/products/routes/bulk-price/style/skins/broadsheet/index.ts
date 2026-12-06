import { css } from "framework";

export default () => css`
  h2 {
    font-family: var(--sans);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  table {
    border-block-start: 2px solid var(--text);
  }
`;
