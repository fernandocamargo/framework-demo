import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    color: var(--text);
  }
  & {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: 0.75rem;
    padding-block-start: 0.5rem;
    border-block-start: 5px solid var(--text);
    h2 {
      font-family: var(--sans);
      font-size: 0.95rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    p {
      color: var(--muted);
      font-style: italic;
    }
    .react-aria-Link:has(> [itemtype="https://schema.org/CreateAction"]) {
      background: var(--text);
      color: var(--surface);
      box-shadow: 3px 3px 0 var(--accent);
    }
  }
`;
