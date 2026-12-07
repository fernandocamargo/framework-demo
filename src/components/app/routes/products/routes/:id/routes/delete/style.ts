import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: var(--space-4);
  }
  & > h2 {
    font-size: var(--type-heading);
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: -0.2px;
  }
  footer {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-4);
  }
  [role="alert"] {
    background: var(--danger-soft);
    color: var(--danger);
  }
`;
