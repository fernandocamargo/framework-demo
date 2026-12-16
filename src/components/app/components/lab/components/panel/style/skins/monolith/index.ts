import { css } from "framework";

export default () => css`
  & {
    inset-block: calc(var(--header) + 8px) var(--lab-bottom);
    border-color: var(--layer-border);
    border-radius: 0px;
    background: var(--layer);
    box-shadow: none;
    scale: none;
    translate: none;
    clip-path: inset(0 0 0 0);
    transition:
      clip-path var(--motion-enter),
      opacity var(--motion-enter);
    @starting-style {
      clip-path: inset(0 0 100% 0);
      opacity: 0;
    }
  }
  > header {
    border-block-end-color: var(--border);
  }
  > header > div > :is(output, strong) {
    border-radius: 0px;
    &::before {
      border-radius: 0px;
    }
  }
  > header > div > output {
    border-color: var(--ok);
    background: var(--ok-soft);
    color: var(--ok);
  }
  > header > button {
    border-inline-start-color: var(--border);
    border-radius: 0px;
    color: var(--text);
    &:is(:hover, [data-hovered]) {
      background: var(--surface-2);
      color: var(--text);
    }
  }
  [role="tablist"] {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0;
    border-block-end: 1px solid var(--border);
    background: var(--plate);
  }
  [role="tab"],
  [role="tab"] + [role="tab"] {
    min-inline-size: 0;
    min-block-size: var(--control);
    padding-inline: 2px;
    border: 0;
    border-block-end: 2px solid transparent;
    border-radius: 0px;
    font-family: var(--mono);
    font-size: clamp(0.5625rem, 2.1vw, 0.6875rem);
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    text-align: center;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition:
      background-color var(--touch) var(--ease),
      border-color var(--touch) var(--ease),
      color var(--touch) var(--ease);
  }
  [role="tab"] + [role="tab"] {
    border-inline-start: 1px solid var(--border);
  }
  [role="tab"][aria-selected="true"] {
    border-block-end-color: var(--accent);
    background: var(--surface);
    color: var(--text);
    box-shadow: none;
  }
  [role="tabpanel"] > ol {
    border-inline-start-color: var(--border);
    > li {
      border-block-end-color: var(--border);
      transition:
        opacity var(--motion-enter),
        translate var(--motion-enter);
    }
    > li[itemtype]::after {
      border-radius: 0px;
    }
  }
  > footer {
    border-block-start-color: var(--border);
    background: var(--plate);
    > div + div {
      border-inline-start-color: var(--border);
    }
  }
  @media (width < 64rem) {
    & {
      inset-block-end: calc(
        var(--tools-bottom, 76px + env(safe-area-inset-bottom)) + var(--space-2)
      );
    }
  }
`;
