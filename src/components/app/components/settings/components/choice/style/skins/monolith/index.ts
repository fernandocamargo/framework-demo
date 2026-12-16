import { css } from "framework";

export default () => css`
  & {
    flex: 1;
    min-inline-size: max-content;
  }
  button {
    inline-size: 100%;
    min-block-size: var(--segment);
    border-color: transparent;
    border-radius: 0px;
    background: transparent;
    color: var(--subtle);
    box-shadow: none;
    font-family: var(--mono);
    font-size: 0.6875rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    &:is(:hover, [data-hovered]) {
      border-color: var(--border);
      background: var(--surface);
      color: var(--text);
    }
    &[aria-pressed="true"],
    &[aria-pressed="true"]:is(:hover, [data-hovered]) {
      border-color: var(--accent);
      background: var(--accent);
      color: var(--on-accent);
      box-shadow: none;
    }
    &[aria-pressed="true"]:focus-visible {
      outline: 2px solid var(--ink);
      outline-offset: 2px;
      box-shadow: none;
    }
  }
`;
