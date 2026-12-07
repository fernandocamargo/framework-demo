import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 16px 24px;
    margin-block-end: 32px;
  }
  h2 {
    font-size: 40px;
    line-height: 1;
    letter-spacing: -0.045em;
  }
  hgroup > p {
    margin-block-start: 10px;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
  }
  > div {
    display: flex;
    flex-direction: row-reverse;
    /* The markup separates the two links with a space. */
    font-size: 0;
  }
  @media (width < 48rem) {
    & {
      grid-template-columns: minmax(0, 1fr);
      margin-block-end: 24px;
    }
    h2 {
      font-size: 32px;
    }
    > div {
      justify-content: start;
    }
  }
`;
