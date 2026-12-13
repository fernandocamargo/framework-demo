import { css } from "framework";

export default () => css`
  data,
  & > :last-child {
    font-variant-numeric: tabular-nums;
  }
  & {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 14px;
    padding: 12px 24px;
    border-block-end: 1px solid var(--pencil, var(--border));
  }
  &:last-child {
    border-block-end: 0;
  }
  [itemprop="orderQuantity"] {
    color: var(--muted);
    min-inline-size: 3ch;
  }
  span[itemprop="orderedItem"] {
    display: flex;
    align-items: center;
    gap: 12px;
    min-inline-size: 0;
  }
  figure {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    isolation: isolate;
    inline-size: 44px;
    block-size: 44px;
    margin: 0;
    padding: 3px;
    border: 1px solid var(--pencil, var(--border));
    background: var(--plate, var(--surface-2));
    overflow: hidden;
  }
  figure > img {
    max-inline-size: 100%;
    max-block-size: 100%;
    inline-size: auto;
    block-size: auto;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
  @media (width < 48rem) {
    & {
      padding-inline: 16px;
    }
  }
`;
