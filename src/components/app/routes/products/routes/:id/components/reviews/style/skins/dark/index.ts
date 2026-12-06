import { css } from "framework";

export default () => css`
  & {
    gap: 0.6rem;
    padding-block-start: 1rem;
    border-block-start: 1px solid var(--border);
  }
  h3 {
    font-size: 0.95rem;
  }
  ul {
    gap: 0.75rem;
  }
  meter {
    inline-size: 5.5rem;
    block-size: 1.1rem;
  }
  [itemprop="reviewBody"] + p {
    font-size: 0.87rem;
  }
  &[aria-busy="true"] > div {
    block-size: 3.5rem;
    border-radius: var(--radius-s);
    background: var(--surface-2);
  }
`;
