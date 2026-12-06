import { css } from "framework";

export default () => css`
  &:where(:not(.creating)) header {
    padding-inline-end: 5rem;
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 1rem;
  }
  header,
  footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  form,
  fieldset {
    display: grid;
    gap: 1rem;
  }
  form {
    margin-block-start: 1.5rem;
  }
  fieldset {
    padding: 0;
    border: 0;
  }
  &:where(:not(.creating)) > header > h2 {
    font-size: 1.5rem;
    letter-spacing: -0.02em;
  }
  fieldset > label:has(> :is(input, textarea)) {
    display: grid;
    gap: 0.35rem;
  }
  input,
  textarea {
    inline-size: 100%;
    padding: 0.65rem;
    border: 1px solid var(--border);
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
    color: var(--danger);
  }
  [role="alertdialog"] {
    display: grid;
    gap: 1rem;
    padding: 1rem;
    border: 1px solid var(--border);
    border-radius: var(--radius-s);
  }
`;
