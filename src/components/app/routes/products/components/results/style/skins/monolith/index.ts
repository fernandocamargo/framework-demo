import { css } from "framework";

export default () => css`
  & {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--space-3);
    padding-block-end: var(--space-3);
    border-block-end: 1px solid var(--border);
  }
  h2 {
    font: 700 clamp(2.25rem, 5vw, 5rem) / 0.98 var(--heading);
    letter-spacing: -0.05em;
  }
  hgroup > p {
    margin-block-start: var(--space-2);
    color: var(--subtle);
    font: 600 0.75rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  > div {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    font-size: 0;
  }
  @media (width < 48rem) {
    > div {
      flex-basis: 100%;
      min-block-size: var(--control);
    }
  }
`;
