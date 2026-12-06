import { css } from "framework";

export default () => css`
  & {
    accent-color: var(--accent);
  }
  figcaption {
    font-size: 0.87rem;
  }
  ol {
    grid-template-rows: repeat(8, minmax(3.4rem, auto));
    gap: 0.3rem;
  }
`;
