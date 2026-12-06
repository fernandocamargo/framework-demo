import { css } from "framework";

export default () => css`
  & > header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-block-end: 1.25rem;
  }
`;
