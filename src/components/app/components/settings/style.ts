import { css } from "framework";

export default () => css`
  & {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
    margin: 0 0 0 auto;
    padding: 0;
  }
  fieldset {
    min-inline-size: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }
  legend {
    padding: 0;
    color: var(--muted);
    font-size: 0.75rem;
  }
  menu {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;
