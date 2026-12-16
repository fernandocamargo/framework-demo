import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-3);
    padding: var(--space-4);
    min-inline-size: 0;
  }
  form {
    display: grid;
    gap: var(--space-3);
  }
  input {
    inline-size: 100%;
    border-radius: 0px;
  }
  form > button {
    justify-self: start;
  }
  > small {
    color: var(--subtle);
    font: 600 0.6875rem / 1.4 var(--mono);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  > button[value] {
    justify-content: space-between;
    min-block-size: var(--account-row);
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface-2);
    color: var(--text);
    box-shadow: none;
    > small {
      color: var(--subtle);
      font: 500 0.6875rem / 1.4 var(--mono);
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    &:is(:hover, [data-hovered]) {
      border-color: var(--ink);
      background: var(--surface-3);
    }
  }
  > span {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-inline-size: 0;
    > span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  img {
    flex: none;
    border: 1px solid var(--border);
    border-radius: 0px;
    object-fit: cover;
  }
`;
