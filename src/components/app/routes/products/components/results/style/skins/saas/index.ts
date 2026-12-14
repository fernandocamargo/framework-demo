import { css } from "framework";

export default () => css`
  & {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: end;
    gap: var(--space-3);
  }
  h2 {
    font-size: var(--type-page);
  }
  hgroup > p {
    margin-block-start: var(--space-1);
  }
  > div {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    font-size: 0;
  }
  @media (width < 48rem) {
    > div {
      flex-basis: 100%;
      min-block-size: var(--control);
    }
  }
`;
