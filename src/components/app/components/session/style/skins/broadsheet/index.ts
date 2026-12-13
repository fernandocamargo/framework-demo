import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
    font-family: var(--serif);
  }
  &:has(> button) {
    max-inline-size: clamp(6rem, 14vw, 12rem);
  }
  > button {
    max-inline-size: 100%;
  }
  > button > span {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-inline-size: 0;
    > span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  > button img {
    flex: none;
    border: 1px solid var(--text);
    object-fit: cover;
    filter: grayscale(1);
  }
  [popover] {
    inset: calc(var(--header) + var(--popover-gap, 8px)) var(--space-3) auto
      auto;
    inline-size: min(20rem, calc(100vw - var(--space-5)));
    border: 2px solid var(--text);
    background: var(--surface);
    box-shadow: var(--shadow);
    text-align: start;
  }
  @supports (position-area: block-end span-inline-start) {
    [popover] {
      inset: auto;
      position-area: block-end span-inline-start;
      position-try-fallbacks: flip-block, flip-inline;
      margin: var(--popover-gap, 8px) 0;
    }
  }
  [popover] > header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    gap: 8px;
    margin-block-end: 16px;
  }
  [popover] > header > h2 {
    font-size: var(--type-heading);
    font-weight: 600;
  }
  [popover] > header > button {
    inline-size: var(--control);
    min-block-size: var(--control);
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--muted);
    font-size: 0;
    > span[aria-hidden="true"] {
      display: inline;
      font-size: var(--type-heading);
    }
    &:hover {
      background: var(--surface-3);
      color: var(--text);
    }
  }
  [popover] > div[aria-busy="true"] > output {
    display: block;
    color: var(--muted);
    font-size: var(--type-small);
    font-style: italic;
  }
  [popover] > div[aria-busy="true"] > ul[aria-hidden="true"] {
    display: grid;
    gap: 10px;
    margin-block-start: 12px;
    > li {
      block-size: 32px;
      border: 1px solid var(--interim-border);
      background: var(--interim-fill);
    }
  }
`;
