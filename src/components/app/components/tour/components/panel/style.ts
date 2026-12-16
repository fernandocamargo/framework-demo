import { css } from "framework";

export default () => css`
  & {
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
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: var(--space-4);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    background: var(--sheet, var(--surface-3));
    color: var(--text);
    box-shadow: var(--shadow);
    transform-origin: bottom left;
    opacity: 1;
    translate: 0 0;
    transition:
      opacity 240ms cubic-bezier(0.22, 1, 0.36, 1),
      translate 240ms cubic-bezier(0.22, 1, 0.36, 1);
    @starting-style {
      opacity: 0;
      translate: 0 10px;
    }
  }
  > header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
  }
  > header > div {
    display: flex;
    align-items: baseline;
    gap: var(--space-2);
    min-inline-size: 0;
  }
  > header > div > h2 {
    margin: 0;
    color: var(--subtle, var(--muted));
    font-family: var(--mono);
    font-size: var(--type-caption, 11px);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  > header > div > span {
    color: var(--subtle, var(--muted));
    font-family: var(--mono);
    font-size: var(--type-caption, 11px);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  > header > button {
    flex: none;
    inline-size: var(--control);
    min-inline-size: var(--control);
    min-block-size: var(--control);
    padding: 0;
    border-color: transparent;
    background: transparent;
    color: var(--subtle, var(--muted));
    font-size: 0;
    > span[aria-hidden="true"] {
      display: inline-block;
      font: 400 18px / 1 var(--sans);
    }
    &:is(:hover, [data-hovered]) {
      border-color: var(--border);
      background: var(--surface-2);
      color: var(--text);
    }
  }
  > progress {
    appearance: none;
    display: block;
    inline-size: 100%;
    block-size: 3px;
    border: 0;
    border-radius: var(--radius-full, 9999px);
    background: var(--surface-2, var(--paper-3));
    accent-color: var(--accent);
    overflow: hidden;
  }
  > progress::-webkit-progress-bar {
    border-radius: inherit;
    background: var(--surface-2, var(--paper-3));
  }
  > progress::-webkit-progress-value {
    border-radius: inherit;
    background: var(--accent);
    transition: inline-size 200ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  > progress::-moz-progress-bar {
    border-radius: inherit;
    background: var(--accent);
  }
  [data-step-body] {
    animation: tour-step-arrive 160ms ease-out both;
  }
  @keyframes tour-step-arrive {
    from {
      opacity: 0;
      translate: 0 4px;
    }
  }
  [data-step-body] h3 {
    margin: 0;
    color: var(--text);
    font-family: var(--heading);
    font-size: var(--type-heading);
    font-weight: var(--weight-panel, 650);
    line-height: 1.25;
    letter-spacing: var(--tracking-panel, -0.02em);
    text-wrap: balance;
  }
  [itemprop="text"] {
    margin: var(--space-1) 0 0;
    color: var(--subtle, var(--muted));
    font-size: var(--type-small);
    line-height: 1.5;
    text-wrap: pretty;
  }
  [role="alert"] {
    margin: 0;
    padding: var(--space-2) var(--space-3);
    border: 1px solid color-mix(in srgb, var(--danger) 30%, transparent);
    border-radius: var(--radius-s);
    background: var(--danger-soft);
    color: var(--danger);
    font-size: var(--type-caption);
    line-height: 1.4;
  }
  output {
    display: block;
    margin: 0;
    padding: var(--space-2) var(--space-3);
    border: 1px solid
      color-mix(in srgb, var(--warn, var(--border-strong)) 30%, transparent);
    border-radius: var(--radius-s);
    background: var(--warn-soft, var(--surface-2));
    color: var(--warn, var(--text));
    font-size: var(--type-caption);
    line-height: 1.4;
  }
  > menu {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  > menu > [data-keys] {
    display: none;
    align-items: center;
    gap: 4px;
    margin-inline-end: auto;
    opacity: 0.78;
  }
  > menu > li > button {
    border-color: var(--border);
    background: transparent;
    color: var(--subtle, var(--muted));
    &:is(:hover, [data-hovered]):not(:disabled, [data-disabled]) {
      border-color: var(--border-strong);
      background: var(--surface-2);
      color: var(--text);
    }
  }
  > menu > li > button[data-primary="true"] {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--on-accent);
    font-weight: 600;
    &:is(:hover, [data-hovered]) {
      border-color: var(--accent-hover, var(--accent));
      background: var(--accent-hover, var(--accent));
      color: var(--on-accent-hover, var(--on-accent));
    }
  }
  @media (hover: hover) and (pointer: fine) and (width >= 48rem) {
    > menu > [data-keys] {
      display: inline-flex;
    }
  }
  @media (width >= 75rem) {
    &[data-step="product"] {
      inset-inline-start: 12px;
      inline-size: min(23rem, calc(50vw - 24rem - 24px));
    }
  }
  @media (width < 48rem) {
    & {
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
    &[data-step="product"] {
      inset: calc(var(--header) + 8px) var(--space-3) auto var(--space-3);
      transform-origin: top center;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    &,
    [data-step-body],
    > progress::-webkit-progress-value {
      animation: none;
      transition: none;
    }
  }
`;
