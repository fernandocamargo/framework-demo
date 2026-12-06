import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }

  & {
    display: flex;
    gap: 0.4rem;
    align-items: baseline;
  }
  dt {
    font-family: var(--sans);
    font-size: 0.7rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
`;
