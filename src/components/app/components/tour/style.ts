import { css } from "framework";

export default () => css`
  [data-loading] {
    position: fixed;
    inset: auto auto calc(var(--footer) + 8px) 1rem;
    z-index: 210;
    display: grid;
    block-size: min(20rem, calc(100dvh - var(--header) - var(--footer) - 16px));
    min-block-size: min(18.5rem, 60dvh);
    padding: var(--space-4);
    inline-size: min(24rem, calc(100vw - 2rem));
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    background: var(--sheet, var(--surface-3));
    color: var(--text);
    box-shadow: var(--shadow);
  }
  [data-loading] > p[role="status"] {
    padding: 12px 16px;
    color: var(--dim, var(--muted));
    font-size: var(--type-caption, 12px);
  }
  @media (width < 48rem) {
    [data-loading] {
      inset-block-end: calc(
        56px + var(--space-4) + env(safe-area-inset-bottom)
      );
    }
  }
`;
