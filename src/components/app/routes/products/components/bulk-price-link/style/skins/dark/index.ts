import { css } from "framework";

export default () => css`
  & {
    display: inline-flex;
    align-items: center;
    min-block-size: var(--control);
    margin-inline-start: -1px;
    padding-inline: 14px;
    border: 1px solid var(--line);
    background: var(--sheet);
    color: var(--ink);
    font: 600 13px / 1 var(--sans);
    text-decoration: none;
    white-space: nowrap;
  }
  &:hover {
    background: var(--paper-2);
    color: var(--ink);
  }
  &:active {
    background: var(--paper-3);
  }
`;
