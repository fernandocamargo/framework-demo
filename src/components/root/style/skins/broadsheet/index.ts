import { css } from "framework";

export default () => css`
  & {
    --bg: #f1ebdf;
    --surface: #f8f4ea;
    --surface-2: #e6decd;
    --border: #1c1a17;
    --border-strong: #1c1a17;
    --text: #1c1a17;
    --muted: #5d564b;
    --accent: #a3201a;
    --accent-hover: #7f1813;
    --on-accent: #f8f4ea;
    --accent-soft: #f0dcd2;
    --danger: #a3201a;
    --danger-soft: #f0dcd2;
    --warn: #7a5600;
    --warn-soft: #efe2bd;
    --ok: #24502f;
    --ok-soft: #dce6d2;
    --radius: 0;
    --radius-s: 0;
    --shadow: 6px 6px 0 var(--text);
    --ring: 0 0 0 2px var(--surface), 0 0 0 4px var(--accent);
    /* The masthead scrolls with the page: nothing is pinned under it. */
    --header: 0px;
    --serif:
      "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia,
      serif;
    --sans:
      "Franklin Gothic Medium", "Arial Narrow", "Helvetica Neue", Arial,
      sans-serif;
    --mono: ui-monospace, "Courier New", monospace;
    /* Waiting content uses engraved hatching. */
    --placeholder: repeating-linear-gradient(
        -45deg,
        var(--surface-2) 0 5px,
        transparent 5px 10px
      )
      0 0 / 200% 100%;
  }

  :where(h1, h2, h3) {
    font-family: var(--serif);
  }
  :where(code, kbd, time) {
    font-family: var(--mono);
  }
  .react-aria-Button,
  :where(menu, footer, nav) .react-aria-Link {
    min-block-size: 2.2rem;
    border: 1.5px solid var(--text);
    border-radius: 0;
    background: transparent;
    color: var(--text);
    font-family: var(--sans);
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    &[data-hovered],
    &:not([data-rac]):hover:not([data-disabled]) {
      background: var(--text);
      color: var(--surface);
    }
  }
  .react-aria-Link {
    color: var(--text);
    text-decoration: underline;
    text-underline-offset: 3px;
    &[data-hovered],
    &:not([data-rac]):hover:not([data-disabled]) {
      color: var(--accent);
    }
  }
  [role="alert"] {
    border: 1px solid currentColor;
    border-inline-start-width: 6px;
    border-radius: 0;
    background: var(--surface);
    font-style: italic;
  }
`;
