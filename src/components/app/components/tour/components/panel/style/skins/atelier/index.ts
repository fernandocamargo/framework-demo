import { css } from "framework";

export default () => css`
  & {
    border-color: var(--layer-border);
    border-radius: var(--radius-l);
    background: var(--layer);
    box-shadow: var(--shadow);
  }
  [data-step-body] h3 {
    font-family: var(--heading);
    font-weight: 400;
    letter-spacing: -0.02em;
  }
  @media (width >= 64rem) {
    & {
      inset-block-end: calc(80px + env(safe-area-inset-bottom));
      max-block-size: min(
        26rem,
        calc(100dvh - var(--header) - 96px - env(safe-area-inset-bottom))
      );
    }
  }
  @media (48rem <= width < 64rem) {
    & {
      inset: calc(var(--header) + 12px) 1rem auto auto;
      max-block-size: min(
        26rem,
        calc(100dvh - var(--header) - 96px - env(safe-area-inset-bottom))
      );
      transform-origin: top right;
    }
  }
  @media (width < 48rem) {
    & {
      inset-block-end: calc(
        74px + var(--space-3) + env(safe-area-inset-bottom)
      );
      max-block-size: min(
        22rem,
        calc(
          100dvh - var(--header) - 74px - var(--space-6) -
            env(safe-area-inset-bottom)
        )
      );
    }
  }
`;
