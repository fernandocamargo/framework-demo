import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  ul {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  meter {
    display: block;
  }
  [itemprop="reviewBody"] + p {
    color: var(--muted);
  }
`;
