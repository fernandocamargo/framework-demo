import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    padding: var(--space-4);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
  output {
    border-radius: var(--radius-full);
    background: var(--surface-2);
    &[data-socket="live"] {
      background: var(--ok-soft);
      color: var(--ok);
    }
  }
  figure,
  section[aria-labelledby="observatory-feed"],
  > section[aria-labelledby="observatory-event"] > div,
  section[aria-labelledby="observatory-arrivals"] {
    min-inline-size: 0;
    background: var(--bg);
  }
  section[aria-labelledby="observatory-arrivals"] {
    overflow-x: auto;
  }
`;
