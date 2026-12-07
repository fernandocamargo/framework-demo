import { css } from "framework";

export default () => css`
  .react-aria-Dialog > button {
    position: absolute;
    inset-block-start: 1rem;
    inset-inline-end: 1rem;
  }
  .react-aria-Dialog > header > h2,
  article[aria-busy="true"] > header > h2 {
    font-size: var(--type-heading);
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: -0.2px;
  }
  article[aria-busy="true"] > div {
    block-size: 12rem;
    border-radius: var(--radius-s);
    background: var(--surface-2);
  }
  > .react-aria-Modal {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  [itemprop="additionalProperty"] {
    padding: 0.05rem 0.4rem;
    background: var(--accent);
    color: var(--on-accent);
    font-family: var(--sans);
    font-size: 0.62rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  & article[aria-busy="true"] > div {
    border: 1px solid var(--text);
    background: var(--placeholder);

    &:nth-child(1) {
      inline-size: 70%;
      block-size: 2.4rem;
    }
    &:nth-child(2) {
      block-size: 12rem;
    }
    &:nth-child(3) {
      block-size: 4rem;
    }
  }
`;
