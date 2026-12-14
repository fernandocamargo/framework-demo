import { css } from "framework";

export default () => css`
  @media (width < 48rem) {
    > .react-aria-Modal[data-fill-on-mobile] {
      block-size: min(46rem, calc(100dvh - 24px));
    }
  }
`;
