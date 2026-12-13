import { css } from "framework";

/* The ledger of orders: ruled entries from one construction line to the other, and the pages under them. */
export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0;
  }
  > header {
    padding-block: 32px 12px;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
  }
  &[aria-busy="true"]:not([inert]) > header p {
    font-family: var(--mono);
  }
  ul[aria-label] {
    display: grid;
    margin: 0 calc(var(--gutter) * -1);
    padding: 0;
    list-style: none;
    border-block: 1px solid var(--line);
    transition: opacity var(--sheet-in) var(--ease-arrive) 60ms;
    @starting-style {
      opacity: 0;
    }
  }
  &[aria-busy="true"]:not([inert]) > ul[aria-hidden="true"] {
    margin-inline: calc(var(--gutter) * -1);
  }
  > section[aria-label] {
    margin-block: 24px;
  }
  nav {
    display: flex;
    justify-content: end;
    margin: -1px calc(var(--gutter) * -1) 0;
    font-size: var(--type-caption);
    > * {
      display: flex;
      align-items: center;
      min-block-size: 44px;
      padding-inline: 16px;
      border-inline-start: 1px solid var(--line);
      border-block-end: 1px solid var(--line);
    }
    > a {
      font-weight: 600;
      text-decoration: none;
    }
    > span {
      color: var(--dim);
      font-family: var(--mono);
      font-variant-numeric: tabular-nums;
    }
    > a[data-disabled],
    > a[data-disabled]:hover {
      background: transparent;
      color: var(--dim);
      cursor: default;
      text-decoration: line-through;
      text-decoration-color: var(--pencil);
    }
  }
  @media (width < 48rem) {
    nav > span {
      flex: 1;
      justify-content: center;
      border-inline-start: 0;
    }
  }
`;
