import { css } from "framework";

export default () => css`
  & {
    padding: 1.5rem;
  }
  > header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-block-end: 1.25rem;
  }
  h2 {
    margin: 0;
  }
  input {
    inline-size: 100%;
    padding: 0.75rem;
    font: inherit;
    margin-block-end: 0.75rem;
  }
  ul {
    list-style: none;
    padding: 0;
  }
`;
