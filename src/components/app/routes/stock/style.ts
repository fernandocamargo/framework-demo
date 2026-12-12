import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  & > header time {
    color: var(--muted);
  }
  dl {
    margin: 0;
  }
  section > ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  &[aria-busy="true"] > ul > li {
    border-block-end: 1px solid var(--border);
  }
`;
