import { css } from "framework";

/* The editor: a printed form. Its boxes are ruled in ink, and its foot holds what the person decides. */
export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  > [role="note"] {
    margin: 20px 24px 0;
  }
  /* Each field has its cell, and under each row a line is kept free for a message. */
  fieldset {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 28px 20px;
    padding: 24px 24px 32px;
  }
  fieldset > label:nth-of-type(1),
  fieldset > label:nth-of-type(1) + span[id] {
    grid-area: 1 / 1 / auto / -1;
  }
  fieldset > label:nth-of-type(2) {
    grid-area: 2 / 1 / auto / -1;
  }
  fieldset > label:nth-of-type(3),
  fieldset > label:nth-of-type(3) + span[id] {
    grid-area: 3 / 1;
  }
  fieldset > label:nth-of-type(4) {
    grid-area: 3 / 2;
  }
  fieldset > label:nth-of-type(5),
  fieldset > label:nth-of-type(5) + span[id] {
    grid-area: 4 / 1;
  }
  fieldset > label:nth-of-type(6),
  fieldset > label:nth-of-type(6) + span[id] {
    grid-area: 4 / 2;
  }
  /* A message lies in the free line under its control. It takes no room, so no field moves. */
  fieldset > label + span[id] {
    align-self: end;
    translate: 0 calc(100% + 5px);
  }
  :is(input, select, textarea) {
    inline-size: 100%;
  }
  textarea {
    min-block-size: 104px;
    resize: vertical;
    field-sizing: content;
    max-block-size: 192px;
  }
  /* The server refused the save: a red notice over the foot. The fields keep what the person wrote. */
  form > [role="alert"] {
    margin: 0 24px 24px;
    background: var(--danger-soft);
    color: var(--danger);
  }
  /* A question that interrupts the form takes the foot's place, on a hatch-free band of the page's stock. */
  form > [role="alertdialog"] {
    position: sticky;
    inset-block-end: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    gap: 4px 0;
    padding: 16px 24px;
    border: 0;
    border-block-start: 1px solid var(--line);
    background: var(--paper);
    box-shadow: none;
    > h3 {
      grid-area: 1 / 1;
    }
    > p {
      grid-area: 2 / 1;
      color: var(--dim);
    }
    > p:first-child {
      grid-row: 1 / span 2;
      color: var(--ink);
    }
    > button {
      grid-row: 1 / span 2;
    }
    > button:first-of-type {
      grid-column: 2;
      margin-inline-start: 24px;
    }
    > button:last-of-type {
      grid-column: 3;
      margin-inline-start: -1px;
    }
    > button:last-of-type {
      background: var(--ink);
      color: var(--sheet);
      &[data-hovered] {
        background: var(--sheet);
        color: var(--ink);
      }
    }
  }
  footer > a {
    margin-inline-end: auto;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
  }
  @media (width < 40rem) {
    fieldset {
      grid-template-columns: minmax(0, 1fr);
      padding: 16px 16px 28px;
    }
    fieldset > label:nth-of-type(1),
    fieldset > label:nth-of-type(1) + span[id] {
      grid-area: 1 / 1;
    }
    fieldset > label:nth-of-type(2) {
      grid-area: 2 / 1;
    }
    fieldset > label:nth-of-type(3),
    fieldset > label:nth-of-type(3) + span[id] {
      grid-area: 3 / 1;
    }
    fieldset > label:nth-of-type(4) {
      grid-area: 4 / 1;
    }
    fieldset > label:nth-of-type(5),
    fieldset > label:nth-of-type(5) + span[id] {
      grid-area: 5 / 1;
    }
    fieldset > label:nth-of-type(6),
    fieldset > label:nth-of-type(6) + span[id] {
      grid-area: 6 / 1;
    }
    form > [role="alertdialog"] {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      padding: 16px;
      > h3 {
        grid-area: 1 / 1 / auto / -1;
      }
      > p,
      > p:first-child {
        grid-area: 2 / 1 / auto / -1;
      }
      > button {
        grid-row: 3;
        margin-block-start: 8px;
      }
      > button:first-of-type {
        grid-column: 1;
        margin-inline-start: 0;
      }
      > button:last-of-type {
        grid-column: 2;
      }
    }
  }
  > p[role="alert"] {
    color: var(--dim);
    border: 0;
    background: transparent;
    &::before {
      content: none;
    }
  }
  &[aria-busy="true"] footer > output {
    margin-inline-end: auto;
    min-inline-size: 0;
    flex: 1;
  }
`;
