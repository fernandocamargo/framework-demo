import { css } from "framework";

export default () => css`
  & {
    container-type: inline-size;
    min-inline-size: 0;
    padding: var(--space-3);
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface);
    box-shadow: none;
  }
  form {
    display: grid;
    grid-template-columns: minmax(0, 2fr) repeat(2, minmax(0, 1fr)) auto;
    align-items: end;
    gap: var(--space-3);
    > label {
      min-inline-size: 0;
    }
  }
  :is(input, select) {
    inline-size: 100%;
    border-radius: 0px;
    background: var(--bg);
  }
  input[type="search"]::-webkit-search-cancel-button {
    appearance: none;
  }
  button {
    min-block-size: var(--field);
    border-radius: 0px;
  }
  @container (width < 44rem) {
    form {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      > :is(label:first-of-type, button) {
        grid-column: 1 / -1;
      }
    }
  }
`;
