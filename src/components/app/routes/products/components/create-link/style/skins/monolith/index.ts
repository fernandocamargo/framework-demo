import { css } from "framework";

export default () => css`
  & {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-block-size: var(--control);
    padding: 4px var(--space-3);
    border: 1px solid var(--accent);
    border-radius: 0px;
    background: var(--accent);
    color: var(--on-accent);
    box-shadow: none;
    font: 600 var(--type-button) / 1.2 var(--sans);
    text-decoration: none;
    white-space: nowrap;
    transition:
      background-color var(--touch) var(--ease),
      border-color var(--touch) var(--ease),
      color var(--touch) var(--ease);
    &:is(:hover, [data-hovered]) {
      border-color: var(--accent-hover);
      background: var(--accent-hover);
      color: var(--on-accent-hover);
      text-decoration: none;
    }
    &:is(:active, [data-pressed]) {
      border-color: var(--accent-pressed);
      background: var(--accent-pressed);
      color: var(--on-accent);
    }
  }
`;
