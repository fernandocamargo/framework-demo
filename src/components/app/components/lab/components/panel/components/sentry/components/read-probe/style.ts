import { css } from "framework";

export default () => css`
  display: grid;
  gap: 8px;
  font-size: var(--type-caption, 12px);

  > p {
    margin: 0;
  }

  > button {
    justify-self: start;
    min-block-size: 32px;
    font-size: var(--type-caption, 12px);
  }
`;
