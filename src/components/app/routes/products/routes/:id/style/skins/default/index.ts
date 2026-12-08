import { css } from "framework";

export default () => css`
  /* The sheet waits for its product: its head is there, and the body is ruled and empty. */
  /* The body waits in the layout of the content: the square of the pictures, the head of the reviews,
     and three ruled entries. The sheet does not change its height when the product arrives. */
  article[aria-busy="true"] > header {
    min-block-size: 89px;
  }
  article[aria-busy="true"] > div {
    block-size: 488px;
    background:
      linear-gradient(var(--line) 0 0) 247px 0 / 1px 248px no-repeat,
      linear-gradient(var(--line) 0 0) 0 248px / 100% 1px no-repeat,
      linear-gradient(var(--pencil) 0 0) 0 298px / 100% 1px no-repeat,
      linear-gradient(var(--pencil) 0 0) 0 361px / 100% 1px no-repeat,
      linear-gradient(var(--pencil) 0 0) 0 424px / 100% 1px no-repeat;
  }
  section[aria-busy="true"] > div {
    block-size: 288px;
    background: repeating-linear-gradient(
      to bottom,
      transparent 0 47px,
      var(--pencil) 47px 48px
    );
  }
  @media (width < 48rem) {
    article[aria-busy="true"] > div {
      background:
        linear-gradient(var(--line) 0 0) 0 242px / 100% 1px no-repeat,
        linear-gradient(var(--line) 0 0) 0 352px / 100% 1px no-repeat;
    }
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
