import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: 0.6rem;
    margin: 0;
    color: var(--text);
  }
  @media (min-width: 64rem) {
    &:has(> section[data-ready="true"]) {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      align-items: start;
      > figcaption {
        grid-column: 1 / -1;
      }
    }
  }
  figcaption {
    color: var(--muted);
  }
  ol {
    display: grid;
    grid-template-columns: repeat(11, minmax(0, 1fr));
    margin: 0;
    padding: 0;
    list-style: none;
  }
  &[aria-busy="true"] ol {
    min-block-size: 26rem;
  }
`;
