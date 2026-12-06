import { css } from "framework";

export default () => css`
  .react-aria-Button {
    padding-block: 0.2rem;
    font-size: 0.8rem;
  }
  /* The settings the store holds now. The root's hover rule ties with this one and its sheet comes
     later, so the pressed button under the pointer says its own hover colour. */
  .react-aria-Button[aria-pressed="true"] {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--on-accent);
    &[data-hovered] {
      background: var(--accent-hover);
    }
  }
`;
