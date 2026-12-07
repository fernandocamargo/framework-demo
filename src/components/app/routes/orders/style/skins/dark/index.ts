import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0;
  }
  > header {
    margin-block-end: 12px;
    > h2 {
      font-size: var(--type-page);
      letter-spacing: -0.045em;
    }
  }
  > section[aria-label] {
    margin-block: 32px 24px;
  }
`;
