import { css } from "framework";

export const scope = "global";

// Keyframes must sit outside the selectors that wrap each component skin.
export default () => css`
  @keyframes work {
    to {
      background: var(--hatch) 0 0 / 200% 200% var(--sheet);
      color: var(--ink);
      text-shadow:
        0 0 3px var(--sheet),
        0 0 3px var(--sheet),
        0 0 6px var(--sheet);
    }
  }
  @keyframes wait-enter {
    from {
      visibility: hidden;
    }
  }
  @keyframes hatch-drift {
    to {
      background-position: 9.9px 0;
    }
  }
`;
