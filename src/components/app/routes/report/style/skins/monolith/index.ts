import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-4);
    min-inline-size: 0;
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--space-2) var(--space-4);
    padding-block-end: var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  > header h2 {
    font: 700 clamp(2.25rem, 4.5vw, 4.5rem) / 0.98 var(--heading);
    letter-spacing: -0.05em;
    overflow-wrap: anywhere;
  }
  > header p {
    margin-block-start: var(--space-2);
    color: var(--subtle);
  }
  > header > .source {
    font: 600 0.75rem / 1.4 var(--mono);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
`;
