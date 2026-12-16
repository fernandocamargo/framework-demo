import { css } from "framework";

export default () => css`
  & {
    border-color: var(--layer-border);
    border-radius: 0px;
    background: var(--layer);
    box-shadow: none;
  }
  > header > div > h2 {
    letter-spacing: 0.12em;
  }
  > header > button,
  > progress,
  > progress::-webkit-progress-bar,
  > progress::-webkit-progress-value,
  > progress::-moz-progress-bar,
  [role="alert"],
  output,
  > menu > li > button {
    border-radius: 0px;
  }
  @media (width >= 64rem) {
    & {
      inset-block-end: calc(var(--footer) + 24px);
      max-block-size: min(
        26rem,
        calc(100dvh - var(--header) - var(--footer) - 36px)
      );
    }
  }
  @media (width < 64rem) {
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
