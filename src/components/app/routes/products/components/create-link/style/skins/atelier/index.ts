import { css } from "framework";

export default () => css`
  & {
    display: inline-flex;
    align-items: center;
    min-block-size: var(--control);
    padding-inline: var(--space-3);
    border-radius: var(--radius-s);
    background: var(--accent);
    color: var(--on-accent);
    font-size: var(--type-button);
    font-weight: 600;
    text-decoration: none;
    &:hover {
      background: var(--accent-hover);
      color: var(--on-accent-hover);
    }
  }
`;
