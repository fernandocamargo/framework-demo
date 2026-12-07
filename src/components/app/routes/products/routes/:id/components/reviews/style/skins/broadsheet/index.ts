import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  ul {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  meter {
    display: block;
  }
  [itemprop="reviewBody"] + p {
    color: var(--muted);
  }
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  & {
    gap: 0.8rem;
    padding-block-start: 0.9rem;
    border-block-start: 4px double var(--text);
  }
  h3 {
    font-family: var(--sans);
    font-size: 0.74rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    &::before {
      margin-inline-end: 0.35rem;
      color: var(--text);
    }
  }
  ul {
    grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
    gap: 1rem 1.5rem;
  }
  li {
    display: grid;
    gap: 0.3rem;
    padding-inline-start: 0.75rem;
    border-inline-start: 3px solid var(--text);
  }
  meter {
    appearance: none;
    inline-size: 5rem;
    block-size: 1rem;
    border: 0;
    background: #c9c0ae;
    mask: var(--glyph-star) 0 0 / 1rem 1rem repeat-x;
    -webkit-mask: var(--glyph-star) 0 0 / 1rem 1rem repeat-x;
    &::-webkit-meter-bar {
      border: 0;
      background: #c9c0ae;
    }
    &::-webkit-meter-optimum-value,
    &::-webkit-meter-suboptimum-value,
    &::-webkit-meter-even-less-good-value {
      background: var(--text);
    }
    &::-moz-meter-bar {
      background: var(--text);
    }
  }
  [itemprop="reviewBody"] {
    font-size: 1.05rem;
    font-style: italic;
    &::before {
      content: "“";
    }
    &::after {
      content: "”";
    }
  }
  [itemprop="reviewBody"] + p {
    font-family: var(--sans);
    font-size: 0.66rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    &::before {
      content: "— ";
    }
  }
  &[aria-busy="true"] > div {
    block-size: 4rem;
    border: 1px solid var(--text);
    background: var(--placeholder);
  }

  & {
    --glyph-star: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black'%3E%3Cpath d='m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8L12 3z'/%3E%3C/svg%3E");
  }
`;
