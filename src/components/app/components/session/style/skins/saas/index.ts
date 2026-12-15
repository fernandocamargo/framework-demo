import { css } from "framework";

export default () => css`
  & {
    display: flex;
    min-inline-size: 0;
  }
  > button {
    justify-content: start;
    max-inline-size: 100%;
    background: var(--surface-2);
    &:is(:hover, [data-hovered]) {
      background: var(--surface-3);
    }
    > span {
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
  }
  > button img {
    flex: none;
    border-radius: var(--radius-full);
    object-fit: cover;
  }
  &:has(> [popover]:popover-open) > button[popovertarget] {
    background: var(--accent-soft);
    color: var(--link);
  }
  [popover] {
    inset: calc(var(--header) + var(--popover-gap)) 12px auto auto;
    inline-size: min(22rem, calc(100vw - 24px));
    padding: 0;
  }
  [popover] > header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding: var(--space-3) var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  [popover] > header > h2 {
    font-size: var(--type-panel);
  }
  [popover] > header > button {
    inline-size: var(--control);
    padding: 0;
    font-size: 0;
    > span[aria-hidden="true"] {
      font-size: 20px;
    }
  }
  & > [popover] > div[aria-busy="true"] {
    min-block-size: 19rem;
  }
  [popover] > div[aria-busy="true"],
  [popover] > p {
    padding: var(--space-4);
  }
  section&[role="alert"] {
    flex-wrap: wrap;
    gap: var(--space-1);
    padding: var(--space-1);
  }
  @media (width >= 64rem) {
    &:has(> button[popovertarget]) {
      margin-block-start: auto;
      padding-block-start: var(--space-3);
      border-block-start: 1px solid var(--border);
    }
    > button {
      inline-size: 100%;
      min-block-size: var(--account-row);
    }
    [popover] {
      inset: auto auto 12px calc(var(--rail) + var(--popover-gap));
    }
  }
`;
