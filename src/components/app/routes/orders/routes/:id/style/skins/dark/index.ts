import { css } from "framework";

export default () => css`
  /* A guest, a failure, or a sheet that waits: a statement under the head. */
  .react-aria-Dialog > section[aria-label],
  .react-aria-Dialog > p {
    margin: 24px;
  }
  .react-aria-Dialog > output {
    display: block;
    block-size: 288px;
    padding: 14px 24px;
    color: var(--dim);
    font-size: var(--type-caption);
    background: repeating-linear-gradient(
      to bottom,
      transparent 0 47px,
      var(--pencil) 47px 48px
    );
  }
  > p {
    color: var(--dim);
  }
`;
