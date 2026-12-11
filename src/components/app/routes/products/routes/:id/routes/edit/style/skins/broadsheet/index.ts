import { css } from "framework";

export default () => css`
  & header {
    padding-inline-end: 5rem;
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: var(--space-4);
  }
  header,
  footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
  }
  form,
  fieldset {
    display: grid;
    gap: var(--space-4);
  }
  form {
    margin-block-start: var(--space-5);
  }
  fieldset {
    padding: 0;
    border: 0;
  }
  & > header > h2 {
    font-size: var(--type-heading);
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: -0.2px;
  }
  fieldset > label:has(> :is(input, textarea)) {
    display: grid;
    gap: var(--space-1);
  }
  input,
  textarea {
    inline-size: 100%;
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: inherit;
    font: inherit;
  }
  textarea {
    min-block-size: 5rem;
    resize: vertical;
  }
  [role="alert"] {
    background: var(--danger-soft);
    color: var(--danger);
  }
  [role="alertdialog"] {
    position: static;
    inline-size: auto;
    margin: 0;
    display: grid;
    gap: var(--space-4);
    padding: var(--space-4);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-s);
    color: inherit;
  }
  > header {
    padding-inline-end: 0;
  }
  #product-editor {
    margin-block-start: 24px;
  }
  #product-editor fieldset {
    gap: 16px;
  }
  #product-editor fieldset > label:has(> :is(input, textarea)) {
    gap: 6px;
    color: var(--muted);
    font-size: var(--type-caption);
    font-weight: 500;
  }
  #product-editor :is(input, textarea) {
    min-block-size: var(--field);
    border-color: var(--border-control);
    background-color: var(--field-surface);
    color: var(--text);
    font: 400 var(--type-body) / 1.5 var(--sans);
  }
  #product-editor textarea {
    min-block-size: calc(4lh + 16px);
    max-block-size: calc(8lh + 16px);
    field-sizing: content;
  }
  #product-editor footer > a {
    flex: none;
    margin-inline-end: auto;
    min-block-size: var(--control);
    padding: 6px 0;
    border: 0;
    background: transparent;
    color: var(--danger);
    white-space: nowrap;
    font: 500 var(--type-button) / 1.5 var(--sans);
  }
  @media (width >= 40rem) {
    #product-editor fieldset {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    #product-editor fieldset > label:nth-of-type(-n + 2) {
      grid-column: 1 / -1;
    }
  }
`;
