import { css } from "framework";

/* A deletion asks one question. Its answer is the dangerous one, and it is printed in red. */
export default () => css`
  & {
    gap: 0;
  }
  > p:not([role]) {
    padding: 20px 24px;
  }
  > output {
    padding: 0 24px 20px;
    color: var(--dim);
    font-size: var(--type-caption);
  }
  > [role="note"],
  > [role="alert"] {
    margin: 0 24px 20px;
  }
  > section {
    display: grid;
    gap: 12px;
    padding: 0 24px 20px;
  }
  footer > :last-child:not([data-disabled]) {
    border-color: var(--danger);
    background: var(--danger);
    color: var(--sheet);
    &[data-hovered] {
      background: var(--sheet);
      color: var(--danger);
    }
  }
  @media (width < 48rem) {
    > p:not([role]) {
      padding: 16px;
    }
  }
`;
