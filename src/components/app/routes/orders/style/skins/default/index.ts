import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    min-inline-size: 0;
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
    margin-block-end: 12px;
    > h2 {
      font-size: var(--type-page);
      letter-spacing: -0.045em;
    }
  }
  > section[aria-label] {
    margin-block: 32px 24px;
  }
`;
