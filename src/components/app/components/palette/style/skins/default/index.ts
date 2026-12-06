import { css } from "framework";

export default () => css`
  &.react-aria-Button {
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    color: var(--text);
  }
  &.react-aria-ModalOverlay {
    background: rgb(0 0 0 / 45%);
  }
  > .react-aria-Modal {
    background: var(--surface);
    color: var(--text);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: 0 1.5rem 5rem rgb(0 0 0 / 25%);
  }
`;
