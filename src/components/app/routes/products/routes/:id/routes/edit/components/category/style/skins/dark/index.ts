import { css } from "framework";

export default () => css`
  select {
    inline-size: 100%;
  }
  &[aria-busy="true"] {
    position: relative;
  }
  &[aria-busy="true"] > output {
    position: absolute;
    inset: auto 12px 12px auto;
  }
  &[aria-busy="true"] > output::before {
    margin: 0;
  }
`;
