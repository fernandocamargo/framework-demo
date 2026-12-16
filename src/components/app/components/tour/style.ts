import { css } from "framework";

export default () => css`
  [data-loading] {
    position: fixed;
    inset: auto auto calc(var(--footer) + 12px) 1rem;
    z-index: 210;
    display: grid;
    align-content: start;
    gap: var(--space-3);
    inline-size: min(23rem, calc(100vw - 2rem));
    block-size: auto;
    max-block-size: min(
      26rem,
      calc(100dvh - var(--header) - var(--footer) - 24px)
    );
    padding: var(--space-4);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    background: var(--sheet, var(--surface-3));
    color: var(--text);
    box-shadow: var(--shadow);
  }
  [data-loading] > p[role="status"] {
    padding: var(--space-2) var(--space-3);
    color: var(--dim, var(--muted));
    font-size: var(--type-caption, 12px);
  }
  @media (width < 48rem) {
    [data-loading] {
      inset: auto var(--space-3)
        calc(56px + var(--space-3) + env(safe-area-inset-bottom)) var(--space-3);
      inline-size: auto;
      max-block-size: min(
        22rem,
        calc(
          100dvh - var(--header) - 56px - var(--space-6) -
            env(safe-area-inset-bottom)
        )
      );
    }
  }
`;
