import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-3);
    padding: var(--space-4);
  }
  form {
    display: grid;
    gap: var(--space-3);
  }
  input {
    inline-size: 100%;
  }
  form > button {
    justify-self: start;
  }
  > button[value] {
    justify-content: space-between;
    min-block-size: var(--account-row);
    background: var(--surface-2);
    &:is(:hover, [data-hovered]) {
      background: var(--surface-3);
    }
  }
  img {
    flex: none;
    border-radius: var(--radius-full);
    object-fit: cover;
  }
`;
