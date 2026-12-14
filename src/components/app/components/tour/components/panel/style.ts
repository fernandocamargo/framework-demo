import { css } from "framework";

export default () => css`
  &:is(aside) {
    position: fixed;
    inset: auto auto calc(var(--footer) + 8px) 1rem;
    z-index: 210;
    display: grid;
    gap: var(--space-3);
    inline-size: min(24rem, calc(100vw - 2rem));
    block-size: min(20rem, calc(100dvh - var(--header) - var(--footer) - 16px));
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-auto-rows: auto;
    overflow: auto;
    padding: var(--space-4);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    background: var(--sheet, var(--surface-3));
    color: var(--text);
    box-shadow: var(--shadow);
    transform-origin: bottom left;
    opacity: 1;
    translate: 0 0;
    scale: 1;
    transition:
      opacity 150ms var(--ease-arrive, ease-out),
      translate 190ms var(--ease-arrive, ease-out),
      scale 190ms var(--ease-arrive, ease-out),
      box-shadow 190ms var(--ease-arrive, ease-out);
    @starting-style {
      opacity: 0;
      translate: 0 6px;
      scale: 0.975;
      box-shadow: 0 0 0 var(--shadow-ink, transparent);
    }
  }
  &:is(aside) > header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--space-4);
  }
  h2 {
    margin: 0;
    font-size: var(--type-panel, var(--type-heading));
    font-weight: var(--weight-panel, 500);
    line-height: var(--lh, 1.4);
    letter-spacing: var(--tracking-panel, normal);
  }
  h3 {
    font-size: var(--type-heading);
    font-weight: var(--weight-panel, 500);
    line-height: var(--lh, 1.4);
    letter-spacing: var(--tracking-panel, normal);
  }
  [itemprop="step"] {
    overflow: auto;
  }
  [itemprop="text"] {
    color: var(--muted);
    font-size: var(--type-small);
  }
  @media (width < 48rem) {
    &:is(aside) {
      inset-block-end: calc(
        56px + var(--space-4) + env(safe-area-inset-bottom)
      );
      block-size: min(20rem, calc(100dvh - 7rem - env(safe-area-inset-bottom)));
    }
  }
  progress {
    inline-size: 100%;
    accent-color: var(--accent);
  }
  [role="alert"] {
    background: var(--danger-soft);
    color: var(--danger);
  }
  &:is(aside) > menu {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;
