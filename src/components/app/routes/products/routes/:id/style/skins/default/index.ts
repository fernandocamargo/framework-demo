import { css } from "framework";

export default () => css`
  /* The sheet waits for its product: its head stays live while the body holds the real grid. */
  article[aria-busy="true"] > header {
    min-block-size: 89px;
  }
  :is(article, section)[aria-busy="true"] > header h2 {
    color: var(--dim);
  }
  div[role="alert"][itemtype="https://schema.org/ReadAction"] {
    display: grid;
    justify-items: start;
    gap: 8px;
    border: 0;
    background: transparent;
    color: var(--dim);
    &::before {
      content: none;
    }
  }
`;
