import { css } from "framework";

export default () => css`
  & {
    gap: 0.8rem;
  }
  & > header output {
    font-variant-numeric: tabular-nums;
  }
  ul[aria-label] {
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    overflow: hidden;
  }
  &[aria-busy="true"] ul > li {
    grid-template-columns: minmax(6rem, auto) minmax(9rem, 1fr) minmax(
        10rem,
        1.3fr
      ) auto auto;
    align-items: center;
    gap: 0.75rem;
    padding: 0.7rem 1rem;
    border-block-start: 1px solid var(--border);
    font-size: 0.92rem;
  }
  & > p:not([role]) {
    display: grid;
    justify-items: center;
    border: 1px dashed var(--border-strong);
    border-radius: var(--radius);
    color: var(--muted);
  }
  nav {
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  nav a {
    color: var(--accent);
    &:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
    }
    &[data-disabled] {
      color: var(--muted);
      cursor: default;
      opacity: 0.55;
      text-decoration: none;
    }
  }
  @media (max-width: 44rem) {
    &[aria-busy="true"] ul > li {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.4rem;
    }
  }
  &[aria-busy="true"] ul {
    li {
      block-size: 3.2rem;
      border: 0;
      border-radius: var(--radius-s);
      background: var(--surface-2);
    }
  }
`;
