import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  /* Under each field a line is kept free for its message. */
  form {
    display: grid;
    gap: 26px;
    padding: 16px 16px 16px;
    border-block-end: 1px solid var(--line);
  }
  form > label:nth-of-type(1),
  form > label:nth-of-type(1) + span[id] {
    grid-area: 1 / 1;
  }
  form > label:nth-of-type(2),
  form > label:nth-of-type(2) + span[id] {
    grid-area: 2 / 1;
  }
  form > label + span[id] {
    align-self: end;
    translate: 0 calc(100% + 5px);
  }
  input {
    inline-size: 100%;
  }
  form > button {
    grid-row: auto;
  }
  > small {
    padding: 12px 16px 6px;
    font-weight: 500;
  }
  > button[value] {
    justify-content: space-between;
    min-block-size: 44px;
    padding-inline: 16px;
    border: 0;
    border-block-start: 1px solid var(--pencil);
    background: transparent;
    font-weight: 500;
    translate: none;
    > small {
      font-family: var(--mono);
    }
    &:is(:hover, [data-hovered]) {
      background: var(--ink);
      color: var(--sheet);
      > small {
        color: inherit;
      }
    }
  }
  > button:not([value]) {
    margin: 16px;
  }
`;
