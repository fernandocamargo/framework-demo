import { css } from "framework";

/* The report: its title, and under it the result with its own statement. */
export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0;
  }
  > header {
    display: grid;
    gap: 12px;
    margin-block-end: 20px;
  }
`;
