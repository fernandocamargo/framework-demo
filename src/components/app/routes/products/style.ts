import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
  & > :is(nav, p) > a:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  & > nav > [aria-disabled="true"] {
    opacity: 0.55;
  }
`;
