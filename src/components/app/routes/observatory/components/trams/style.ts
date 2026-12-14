import { css } from "framework";

export default () => css`
  figcaption {
    display: flex;
    flex-wrap: wrap;
    column-gap: var(--space-3);
  }
  figcaption > span {
    white-space: nowrap;
  }
  @media (width < 40rem) {
    figcaption {
      flex-direction: column;
      align-items: start;
    }
  }
`;
