import { css } from "framework";

export default () => css`
  & {
    border: 0;
    background: transparent;
    box-shadow: none;
    padding: 0;
    outline: none;
  }
  > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    padding-inline-start: 16px;
    border-block-end: 1px solid var(--line);
  }
  > header > h2 {
    font: 700 var(--type-text) / var(--lh) var(--heading);
    letter-spacing: -0.01em;
  }
  > header > button {
    inline-size: 44px;
    min-block-size: 44px;
    padding: 0;
    border: 0;
    border-inline-start: 1px solid var(--line);
    background: transparent;
    font-size: 0;
    translate: none;
    > span[aria-hidden="true"] {
      font: 400 20px / 1 var(--sans);
    }
    &[data-hovered] {
      background: var(--ink);
      color: var(--sheet);
    }
  }
  input {
    inline-size: 100%;
    min-block-size: 52px;
    padding-inline: 16px;
    border: 0;
    border-block-end: 1px solid var(--line);
    font-size: 16px;
    outline: none;
    &:hover:not(:disabled) {
      box-shadow: none;
    }
  }
  > p {
    padding: 12px 16px;
    color: var(--dim);
  }
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .react-aria-Menu {
    outline: none;
  }
`;
