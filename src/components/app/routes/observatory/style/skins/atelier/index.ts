import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: clamp(24px, 3vw, 40px);
    min-inline-size: 0;
  }
  > h2 {
    padding-block-end: var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  &[aria-busy="true"] > p {
    color: var(--subtle);
  }
  [data-observatory-placeholder] {
    display: grid;
    grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
    gap: var(--space-4);
  }
  [data-map-placeholder],
  [data-atlas-placeholder],
  [data-feed-placeholder] {
    border: 1px solid var(--border);
    background: var(--surface);
    padding: var(--space-4);
  }
  [data-map-placeholder] {
    grid-column: 1 / -1;
    aspect-ratio: 16 / 10;
  }
  [data-atlas-placeholder] {
    aspect-ratio: 2 / 1;
  }
  [data-map-placeholder],
  [data-atlas-placeholder] {
    background: linear-gradient(
      90deg,
      var(--placeholder),
      color-mix(in srgb, var(--placeholder) 85%, var(--ink) 15%),
      var(--placeholder)
    );
    background-size: 200% 100%;
    animation: framework-interim-breathe 2.2s linear infinite;
  }
  [data-feed-placeholder] {
    display: grid;
    align-content: start;
    gap: 10px;
  }
  &[aria-busy="true"]
    > [data-observatory-placeholder]
    > [data-feed-placeholder]
    > span {
    display: block;
    block-size: 28px;
    background: linear-gradient(
      90deg,
      var(--placeholder),
      color-mix(in srgb, var(--placeholder) 85%, var(--ink) 15%),
      var(--placeholder)
    );
    background-size: 200% 100%;
    border-radius: var(--interim-radius);
    animation: framework-interim-breathe 2.2s linear infinite;
  }

  @media (max-width: 48rem) {
    [data-observatory-placeholder] {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
