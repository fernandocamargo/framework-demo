import { css } from "framework";

/* The step forward of the page: printed solid, and its negative under the hand. */
export default () => css`
  & {
    display: inline-flex;
    align-items: center;
    min-block-size: var(--control);
    margin-inline-start: -1px;
    padding-inline: 14px;
    border: 1px solid var(--line);
    background: var(--ink);
    color: var(--sheet);
    font: 600 13px / 1 var(--sans);
    text-decoration: none;
    white-space: nowrap;
  }
  &:hover {
    background: var(--sheet);
    color: var(--ink);
  }
`;
