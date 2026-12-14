import { css } from "framework";

export default () => css`
  & {
    border-color: var(--layer-border);
    border-radius: var(--radius-l);
    background: var(--layer);
    inset-block-end: calc(var(--footer) + 32px + env(safe-area-inset-bottom));
    scale: none;
    clip-path: inset(0);
    transition:
      clip-path var(--sheet-in) var(--ease-arrive),
      translate var(--sheet-in) var(--ease-arrive),
      opacity var(--sheet-in) var(--ease-arrive);
    @starting-style {
      clip-path: inset(0 0 12% 0);
      translate: 0 10px;
      opacity: 0;
    }
  }
  > header > div > :is(output, strong) {
    border-radius: var(--radius-xs);
    &::before {
      border-radius: inherit;
    }
  }
  > header > div > output {
    background: var(--ok-soft);
    color: var(--ok);
  }
  > header > button:is(:hover, [data-hovered]) {
    background: var(--surface-2);
    color: var(--text);
  }
  [role="tablist"] {
    gap: 2px;
    margin: var(--space-3) var(--space-4) 0;
    padding: 3px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
  }
  [role="tab"],
  [role="tab"] + [role="tab"] {
    min-block-size: var(--control);
    padding-inline: var(--space-1);
    border: 1px solid transparent;
    border-radius: var(--radius-s);
    text-align: center;
  }
  [role="tab"][aria-selected="true"] {
    border-color: var(--border);
    background: var(--surface);
    color: var(--link);
    box-shadow: var(--shadow-card);
  }
  [role="tabpanel"] > ol > li[itemtype]::after {
    border-radius: var(--radius-xs);
  }
`;
