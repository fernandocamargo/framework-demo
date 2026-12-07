import { css } from "framework";

/* One of a set: the cells share their edges, and the chosen one is printed solid. */
export default () => css`
  & {
    flex: 1;
    min-inline-size: 0;
    margin-inline-start: -1px;
  }
  button {
    inline-size: 100%;
    block-size: auto;
    min-block-size: var(--control);
    padding-inline: 8px;
    border: 1px solid var(--line);
    background: var(--sheet);
    color: var(--ink);
    font: 500 var(--type-caption) / 1 var(--mono);
    translate: none;
  }
  button:is(:hover, [data-hovered]) {
    background: var(--paper-2);
    color: var(--ink);
  }
  button[aria-pressed="true"],
  button[aria-pressed="true"]:is(:hover, [data-hovered]) {
    background: var(--ink);
    color: var(--sheet);
  }
`;
