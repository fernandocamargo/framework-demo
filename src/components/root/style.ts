import { css } from "framework";

export default () => css`
  & {
    --glyph-alert: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3 2.5 20h19L12 3zM12 10v4M12 17.2v.3'/%3E%3C/svg%3E");
    --bg: light-dark(#f5f6f8, #0e1014);
    --surface: light-dark(#ffffff, #171a21);
    --surface-2: light-dark(#eef0f4, #1f232c);
    --border: light-dark(#dde1e8, #2b303b);
    --border-strong: light-dark(#b9c0cc, #434b5b);
    --text: light-dark(#151922, #e9ebf1);
    --muted: light-dark(#566070, #a0a9b8);
    --accent: light-dark(#3451d1, #8a9dff);
    --accent-hover: light-dark(#2941b3, #a3b2ff);
    --on-accent: light-dark(#ffffff, #0e1014);
    --danger: light-dark(#c02626, #ff8f8f);
    --danger-soft: light-dark(#fde8e8, #3a1c1f);
    --warn: light-dark(#9a5200, #ffc27a);
    --warn-soft: light-dark(#fff1dc, #3a2a14);
    --radius: 10px;
    --radius-s: 6px;
    --ring: 0 0 0 2px var(--surface), 0 0 0 4px var(--accent);
    --ease: cubic-bezier(0.2, 0, 0, 1);
    --header: 6.25rem;
    min-block-size: 100dvh;
    /* Root keeps the document palette while theme variables reach its descendants. */
    background: light-dark(#f5f6f8, #0e1014);
    color: light-dark(#151922, #e9ebf1);
  }

  /* Portal focus guards keep the document color of their original body container. */
  > [data-focus-scope-start],
  > [data-focus-scope-end] {
    color: CanvasText;
  }

  :focus {
    outline: none;
  }
  [data-focus-visible],
  :focus-visible {
    box-shadow: var(--ring);
  }
  .react-aria-Link {
    color: var(--accent);
    text-decoration: none;
    border-radius: 3px;
    cursor: pointer;
    &[data-hovered] {
      text-decoration: underline;
    }
  }
  .react-aria-Button,
  :where(menu, footer, nav) .react-aria-Link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45em;
    min-block-size: 2.4rem;
    padding: 0 0.9rem;
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-s);
    background: var(--surface);
    color: var(--text);
    font-weight: 550;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;

    &[data-hovered],
    &:not([data-rac]):hover:not([data-disabled]),
    &[data-pressed],
    &:not([data-rac]):active:not([data-disabled]) {
      transition:
        background 120ms var(--ease),
        color 120ms var(--ease),
        border-color 120ms var(--ease),
        transform 120ms var(--ease);
    }

    /* A paging link is a plain anchor (it keeps the focus when it is disabled): it has no react-aria
     states, so the pointer's own stand in for them. */
    &[data-hovered],
    &:not([data-rac]):hover:not([data-disabled]) {
      background: var(--surface-2);
      text-decoration: none;
    }
    &[data-pressed],
    &:not([data-rac]):active:not([data-disabled]) {
      transform: scale(0.98);
    }
    &[data-disabled],
    &[data-pending] {
      opacity: 0.55;
      cursor: default;
    }
  }
  :where(
    footer > :last-child:not([form]),
    [role] > menu > li:last-child:not(:only-child) > *
  ):is(.react-aria-Button, .react-aria-Link) {
    border-color: transparent;
    background: var(--accent);
    color: var(--on-accent);
    &[data-hovered] {
      background: var(--accent-hover);
    }
  }

  [role="alert"] {
    --glyph: var(--glyph-alert);
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 0.6rem;
    row-gap: 0.6rem;
    align-items: start;
    padding: 0.7rem 0.8rem;
    border-radius: var(--radius-s);
    background: var(--warn-soft);
    color: var(--warn);
    &::before {
      content: "";
      grid-row: span 2;
      inline-size: 1.1rem;
      block-size: 1.1rem;
      margin-block-start: 0.15em;
      background: currentColor;
      mask: var(--glyph) center / contain no-repeat;
      -webkit-mask: var(--glyph) center / contain no-repeat;
    }
    > :not(link, meta) {
      grid-column: 2;
    }
    > menu {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    &:has(
      > [itemprop="actionStatus"][href="https://schema.org/FailedActionStatus"]
    ) {
      background: var(--danger-soft);
      color: var(--danger);
    }
  }

  @media (forced-colors: active) {
    *::before,
    *::after {
      forced-color-adjust: none;
    }
  }
`;
