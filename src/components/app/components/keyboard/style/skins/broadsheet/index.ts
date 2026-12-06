import { css } from "framework";

export default () => css`
  &.react-aria-Button {
    border: 2px solid var(--text);
    border-radius: 0;
    background: var(--surface);
    color: var(--text);
  }
  &.react-aria-ModalOverlay {
    background: rgb(28 26 23 / 50%);
    backdrop-filter: grayscale(1);
    color-scheme: light;
  }
  > .react-aria-Modal {
    background: var(--surface);
    color: var(--text);
    border: 2px solid var(--text);
    border-radius: 0;
    box-shadow: 10px 10px 0 var(--text);
    font-family: var(--serif), serif;
  }
`;
