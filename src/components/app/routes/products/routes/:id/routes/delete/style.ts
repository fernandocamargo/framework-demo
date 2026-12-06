import { css } from "framework";

export default () => css`
  & {
    display: grid;
    gap: 1rem;
  }
  & > h2 {
    font-size: 1.5rem;
    letter-spacing: -0.02em;
  }
  footer {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
  }
  [role="alert"] {
    color: var(--danger);
  }
`;
