import { css } from "framework";

export default () => css`
  & {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-block-size: var(--control);
    padding: 4px var(--space-3);
    border: 1px solid var(--border-control);
    border-radius: 0px;
    background: var(--surface);
    color: var(--text);
    box-shadow: none;
    font: 550 var(--type-button) / 1.2 var(--sans);
    text-decoration: none;
    white-space: nowrap;
    transition:
      background-color var(--touch) var(--ease),
      border-color var(--touch) var(--ease),
      color var(--touch) var(--ease);
    &:is(:hover, [data-hovered]) {
      border-color: var(--ink);
      background: var(--surface-2);
      color: var(--text);
      text-decoration: none;
    }
    &:is(:active, [data-pressed]) {
      border-color: var(--ink);
      background: var(--surface-3);
    }
  }
`;
