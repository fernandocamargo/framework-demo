import { css } from "framework";

export default () => css`
  @media (max-width: 40rem) {
    [itemprop="offers"] {
      flex-wrap: wrap;
    }
  }
  & {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem;
    padding-block: 0.4rem;
  }
`;
