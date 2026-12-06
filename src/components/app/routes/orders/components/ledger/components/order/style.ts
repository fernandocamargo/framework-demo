import { css } from "framework";

export default () => css`
  & {
    display: grid;
    [itemprop="acceptedOffer"] {
      font-weight: 700;
    }
  }
  @media (max-width: 44rem) {
    & {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
`;
