import { css } from "framework";

export default () => css`
  & {
    container-type: inline-size;
    padding: var(--space-3);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  form {
    display: grid;
    grid-template-columns: minmax(0, 2fr) repeat(2, minmax(0, 1fr)) auto;
    align-items: end;
    gap: var(--space-3);
  }
  :is(input, select) {
    inline-size: 100%;
    background: var(--bg);
  }
  button {
    min-block-size: var(--field);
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
