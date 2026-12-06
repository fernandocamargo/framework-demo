import { css } from "framework";

export const scope = "global";

export default () => css`
  @keyframes sweep {
    from {
      background-position: -70% 0;
    }
    to {
      background-position: 170% 0;
    }
  }
  [class~="components/app"] {
    & {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto 1fr;
      min-block-size: 100dvh;
    }
    > header {
      position: sticky;
      inset-block-start: 0;
      z-index: 10;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0 0.5rem;
      min-block-size: var(--header);
      padding: 0.45rem clamp(0.75rem, 3vw, 2rem) 0;
      border-block-end: 1px solid var(--border);
      background: var(--surface);
    }
    > header > .skip {
      position: absolute;
      inset-block-start: 0.5rem;
      inset-inline-start: 0.75rem;
      z-index: 1;
      padding: 0.65rem 0.9rem;
      border-radius: var(--radius-s);
      background: var(--accent);
      color: var(--on-accent);
      font-weight: 600;
      clip-path: inset(50%);
      &:focus {
        clip-path: none;
      }
    }
    &[aria-busy="true"] > header::after {
      content: "";
      position: absolute;
      inset: auto 0 -2px;
      block-size: 2px;
      background: linear-gradient(var(--accent) 0 0) 0 0 / 40% 100% no-repeat;
      animation: sweep 900ms var(--ease) infinite;
    }
    &[aria-busy="true"] > header hgroup {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin-inline-end: auto;
      min-inline-size: 0;
      h1 {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        font-size: 1.05rem;
        letter-spacing: -0.01em;
        &::before {
          content: "";
          inline-size: 1.6rem;
          block-size: 1.6rem;
          border-radius: 7px;
          background:
            linear-gradient(var(--on-accent) 0 0) 50% 34% / 55% 2px no-repeat,
            linear-gradient(var(--on-accent) 0 0) 50% 50% / 55% 2px no-repeat,
            linear-gradient(var(--on-accent) 0 0) 34% 66% / 35% 2px no-repeat,
            var(--accent);
        }
      }
    }
    > header nav {
      order: 1;
      display: flex;
      flex: 1 0 100%;
      gap: 0.25rem;
      padding-block: 0.3rem 0.45rem;
      overflow-x: auto;
    }
    > header nav .react-aria-Link {
      flex: none;
      border-color: transparent;
      background: transparent;
      &[data-hovered] {
        background: var(--surface-2);
      }
      &[aria-current="page"] {
        background: var(--surface-2);
        font-weight: 600;
      }
    }
    > main {
      inline-size: min(72rem, 100%);
      justify-self: center;
      padding: clamp(1rem, 3vw, 2rem) clamp(0.75rem, 3vw, 2rem) 6rem;
    }
    @media (max-width: 44rem) {
      > header {
        position: relative;
      }
    }
  }
`;
