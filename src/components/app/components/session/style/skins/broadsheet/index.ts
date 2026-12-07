import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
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
  label {
    color: var(--muted);
    font-size: var(--type-caption);
    font-weight: 500;
  }
  label > input {
    color: var(--text);
    font-size: var(--type-body);
    font-weight: 400;
  }
  > div > div > button[value] {
    justify-content: space-between;
    min-block-size: var(--account-row);
    padding: 6px 12px;
    border: 0;
    background: transparent;
    color: var(--text);
    &:is(:hover, [data-hovered]) {
      background: var(--surface-2);
    }
  }
  img {
    flex: none;
    object-fit: cover;
  }
  [popover] {
    inset: calc(var(--header) + var(--popover-gap, 8px)) var(--space-3) auto
      auto;
    inline-size: min(20rem, calc(100vw - var(--space-5)));
    text-align: start;
  }
  > div > div {
    display: grid;
    gap: var(--space-2);
  }
  form {
    display: grid;
    gap: var(--space-3);
    padding-block-end: var(--space-4);
    margin-block-end: var(--space-2);
    border-block-end: 1px solid var(--border);
  }
  label {
    display: grid;
    gap: 6px;
    min-inline-size: 0;
  }
  input {
    inline-size: 100%;
  }
  [role="alert"] {
    font-size: var(--type-small);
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
  & {
    font-family: var(--serif);
  }
  img {
    border: 1px solid var(--text);
    filter: grayscale(1);
  }
  [popover] {
    border: 2px solid var(--text);
    background: var(--surface);
    box-shadow: var(--shadow);
  }
`;
