import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  & {
    border-radius: 0;
  }
  h2 {
    font-family: var(--sans);
    font-size: 0.95rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    padding-block-start: 0.5rem;
    border-block-start: 5px solid var(--text);
  }
  h3 {
    font-family: var(--serif);
    font-size: 1.7rem;
    font-weight: 400;
  }
  figcaption {
    font-style: italic;
  }
  .map,
  .atlas,
  .catalogue,
  .event,
  .stations,
  .satellite {
    border-radius: 0;
    border-color: var(--text);
  }
  img {
    filter: grayscale(1) contrast(1.15);
    mix-blend-mode: multiply;
  }
  output {
    border-radius: 0;
    font-family: var(--sans);
  }
`;
