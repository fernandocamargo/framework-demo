import { css } from "framework";

export default () => css`
  & {
    border-color: var(--layer-border);
    border-radius: var(--radius-l);
    background: var(--layer);
    box-shadow: var(--shadow);
  }
  @media (width >= 64rem) {
    & {
      inset-block-end: calc(var(--footer) + var(--space-3));
      inset-inline-start: calc(232px + var(--space-4));
      inline-size: min(23rem, calc(100vw - 232px - var(--space-6)));
    }
  }
  @media (width >= 75rem) {
    &[data-step="product"] {
      inset: calc(var(--header) + 12px) 1rem auto auto;
      inline-size: min(23rem, calc(50vw - 24rem - 24px));
      transform-origin: top right;
    }
  }
  @media (width < 64rem) {
    & {
      inset-block-end: calc(var(--tools-bottom, 70px) + var(--space-3));
      max-block-size: min(
        22rem,
        calc(
          100dvh - var(--header) - var(--tools-bottom, 70px) - var(--space-6)
        )
      );
    }
  }
`;
