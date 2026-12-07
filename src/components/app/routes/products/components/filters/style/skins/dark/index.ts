import { css } from "framework";

/* The search strip: four cells that share their edges, like the boxes of a printed form. */
export default () => css`
  & {
    display: block;
    margin-block-end: 28px;
  }
  form {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 12.5rem 12.5rem auto;
    align-items: end;
    padding-inline-start: 1px;
  }
  label {
    margin-inline-start: -1px;
  }
  :is(input, select) {
    inline-size: 100%;
  }
  :is(input, select):is(:hover, :focus-visible) {
    position: relative;
    z-index: 1;
  }
  input[type="search"]::-webkit-search-cancel-button {
    appearance: none;
  }
  /* New product is the page's step forward. Applying filters is not: it is printed open. */
  button,
  button:active {
    margin-inline-start: -1px;
    min-block-size: var(--field);
    padding-inline: 18px;
    background: var(--sheet);
    color: var(--ink);
  }
  button:hover {
    background: var(--ink);
    color: var(--sheet);
  }
  @media (width < 56rem) {
    form {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      row-gap: 12px;
    }
    label:first-of-type,
    button {
      grid-column: 1 / -1;
    }
  }
`;
