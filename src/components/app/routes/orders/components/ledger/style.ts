import { css } from "framework";

export default () => css`
  & {
    display: grid;
  }
  & > header output {
    color: var(--muted);
  }
  ul[aria-label] {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  &[aria-busy="true"] ul > li {
    display: grid;
  }
  & > p:not([role]) {
    padding: 2.5rem 1rem;
  }
  nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
  @media (max-width: 44rem) {
    &[aria-busy="true"] ul > li {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  &[aria-busy="true"] ul {
    display: grid;
    gap: 0.5rem;
  }
`;
