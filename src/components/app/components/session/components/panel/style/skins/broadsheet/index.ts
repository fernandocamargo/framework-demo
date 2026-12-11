import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-2);
    font-family: var(--serif);
  }
  label {
    display: grid;
    gap: 6px;
    min-inline-size: 0;
    color: var(--muted);
    font-size: var(--type-caption);
    font-weight: 500;
  }
  label > input {
    color: var(--text);
    font-size: var(--type-body);
    font-weight: 400;
  }
  > button[value] {
    justify-content: space-between;
    min-block-size: var(--account-row);
    padding: 6px 12px;
    border: 0;
    background: transparent;
    color: var(--text);
    &:is(:hover, [data-hovered]) {
      background: var(--surface-2);
    }
  }
  img {
    flex: none;
    object-fit: cover;
    border: 1px solid var(--text);
    filter: grayscale(1);
  }
  form {
    display: grid;
    gap: var(--space-3);
    padding-block-end: var(--space-4);
    margin-block-end: var(--space-2);
    border-block-end: 1px solid var(--border);
  }
  input {
    inline-size: 100%;
  }
  [role="alert"] {
    font-size: var(--type-small);
  }
`;
