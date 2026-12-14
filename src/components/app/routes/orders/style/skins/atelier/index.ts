import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(24px, 3vw, 40px);
  }
  > [data-orders-placeholder] {
    display: grid;
    gap: var(--space-5);
    &::before {
      content: "";
      display: block;
      min-block-size: 26rem;
      border: 1px solid var(--line);
      background:
        repeating-linear-gradient(
          to right,
          transparent 0 calc(100% / 11 - 1px),
          var(--line) calc(100% / 11 - 1px) calc(100% / 11)
        ),
        repeating-linear-gradient(
          to bottom,
          var(--surface-2) 0 51px,
          var(--line) 51px 52px
        );
    }
  }
  > header {
    padding-block-end: var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  > :is(section[aria-label]:not([class]), p[role="note"]) {
    display: grid;
    justify-items: start;
    gap: var(--space-2);
    padding: var(--space-5);
    border: 1px solid var(--border);
    border-radius: var(--radius-l);
    background: var(--surface);
    box-shadow: var(--shadow-card);
  }
`;
