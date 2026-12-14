import { css } from "framework";

export default () => css`
  &:is(output) {
    grid-area: status;
    display: flex;
    align-items: center;
    align-self: stretch;
    justify-self: stretch;
    gap: 8px;
    margin: 0;
    min-block-size: calc(2lh + 28px);
    padding: 14px var(--gutter);
    color: var(--subtle);
    font-size: var(--type-caption);
  }
  &:is(output)::before {
    content: "";
    flex: none;
    inline-size: 10px;
    block-size: 10px;
    background: var(--accent);
  }
  &:is(output)[aria-busy="true"]::before {
    background: linear-gradient(
      90deg,
      var(--placeholder),
      color-mix(in srgb, var(--placeholder) 85%, var(--ink) 15%),
      var(--placeholder)
    );
    background-size: 200% 100%;
    animation: framework-interim-breathe 2.2s linear infinite;
  }
  &[aria-hidden="true"] {
    grid-area: map;
    position: relative;
    z-index: 1;
    overflow: hidden;
    pointer-events: none;
  }
  &[aria-hidden="true"] span {
    position: absolute;
    translate: -50% -50%;
    min-inline-size: 18px;
    padding-inline: 3px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--ink);
    font: 600 11px / 15px var(--mono);
    text-align: center;
  }
  @media (max-width: 40rem) {
    &:is(output) {
      min-block-size: calc(2lh + 16px);
      padding-block: 4px 12px;
    }
  }
`;
