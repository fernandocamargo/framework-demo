import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-5);
  }
  & > header hgroup {
    display: grid;
    gap: var(--space-1);
    h2 {
      font-size: var(--type-title);
      line-height: 1.2;
      letter-spacing: -0.6px;
    }
    p {
      color: var(--muted);
    }
  }
  & > header > p {
    margin-block-start: var(--space-2);
    color: var(--muted);
    font-size: var(--type-small);
    a {
      color: var(--link);
    }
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
    display: grid;
    gap: 1.25rem;
  }
  & > header {
    display: grid;
    gap: 0.5rem;
    padding-block-start: 0.6rem;
    border-block-start: 5px solid var(--text);
  }
  & > header hgroup h2 {
    font-family: var(--serif);
    font-size: clamp(2.2rem, 6vw, 4.2rem);
    font-weight: 400;
    line-height: 1;
    letter-spacing: -0.01em;
  }
  & > header p {
    padding-block-end: 0.6rem;
    border-block-end: 1px solid var(--text);
    font-style: italic;
    font-size: 1.15rem;
  }
  @media (max-width: 40rem) {
  }
  /* The number stands for the bar: the meter is not drawn. */
  section > ul > li {
    break-inside: avoid;
    padding-block-end: 0.7rem;
    margin-block-end: 0.7rem;
    border-block-end: 1px solid var(--border);
  }
  section > ul > li a {
    font-weight: 600;
  }
  [itemprop="offers"] {
    display: flex;
    gap: 0.5rem;
    font-size: 0.9rem;
    color: var(--muted);
  }

  dl div {
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
  }
  dl dd {
    font-size: 1rem;
  }
  section > ul > li {
    display: block;
  }
`;
