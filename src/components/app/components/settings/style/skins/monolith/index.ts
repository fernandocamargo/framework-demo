import { css } from "framework";

export default () => css`
  & {
    min-inline-size: 0;
  }
  > button {
    anchor-name: --preferences;
  }
  [popover] {
    inset: auto 16px
      calc(var(--dock-bottom) + var(--footer) + var(--popover-gap)) auto;
    inline-size: min(22rem, calc(100vw - 32px));
    padding: var(--space-4);
    border: 1px solid var(--layer-border);
    border-radius: 0px;
    background: var(--layer);
    box-shadow: none;
  }
  [popover] > header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    padding-block-end: var(--space-3);
    margin-block-end: var(--space-4);
    border-block-end: 1px solid var(--border);
  }
  [popover] > header > h2 {
    font-size: var(--type-panel);
    letter-spacing: -0.035em;
  }
  [popover] > header > button {
    inline-size: var(--control);
    padding: 0;
    font-size: 0;
    > span[aria-hidden="true"] {
      font-size: 20px;
    }
  }
  fieldset {
    padding: 0;
    + fieldset {
      margin-block-start: var(--space-3);
    }
  }
  legend {
    margin-block-end: var(--space-1);
  }
  menu {
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
    margin: 0;
    padding: 3px;
    border: 1px solid var(--border);
    border-radius: 0px;
    background: var(--surface-2);
    list-style: none;
  }
  @media (width < 64rem) {
    [popover] {
      inset: auto 0 var(--tools-bottom);
      inline-size: min(30rem, calc(100% - 20px));
      max-inline-size: none;
      max-block-size: calc(100dvh - var(--tools-bottom) - 12px);
      margin-inline: auto;
    }
  }
`;
