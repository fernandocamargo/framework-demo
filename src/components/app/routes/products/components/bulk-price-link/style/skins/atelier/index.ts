import { css } from "framework";

export default () => css`
  & {
    display: inline-flex;
    align-items: center;
    min-block-size: var(--control);
    padding-inline: var(--space-3);
    border: 1px solid var(--border-control);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: var(--text);
    font-size: var(--type-button);
    font-weight: 550;
    text-decoration: none;
    &:hover {
      background: var(--surface-2);
    }
  }
`;
