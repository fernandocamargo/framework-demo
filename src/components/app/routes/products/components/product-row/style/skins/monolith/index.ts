import { css } from "framework";

export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 1fr auto auto;
    min-inline-size: 0;
    background: var(--surface);
    overflow-wrap: anywhere;
  }
  .head,
  .metrics,
  .actions {
    padding: var(--space-3);
  }
  .head {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: start;
    gap: var(--space-2);
  }
  .head > figure {
    inline-size: 56px;
    block-size: 56px;
    margin: 0;
    border: 1px solid var(--border);
    background: var(--plate);
  }
  figure > img {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: contain;
    mix-blend-mode: var(--image-blend);
  }
  hgroup {
    grid-column: 2;
  }
  h3 {
    font: 650 clamp(1.125rem, 2vw, 1.5rem) / 1.1 var(--heading);
    letter-spacing: -0.025em;
  }
  hgroup > p,
  [itemprop="aggregateRating"],
  [itemprop="inventoryLevel"],
  .actions {
    font: 600 0.75rem / 1.4 var(--mono);
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  hgroup > p {
    margin-block-start: var(--space-1);
    color: var(--subtle);
  }
  [itemprop="aggregateRating"] {
    grid-column: 3;
    padding: var(--space-1) var(--space-2);
    border: 1px solid var(--border);
    font-variant-numeric: tabular-nums;
  }
  .metrics,
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-2);
    border-block-start: 1px solid var(--border);
  }
  [itemprop="price"] {
    font: 700 clamp(1.75rem, 3vw, 2.75rem) / 1 var(--heading);
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.045em;
  }
  .actuator {
    display: grid;
    grid-template-columns: var(--control) max-content var(--control);
    align-items: center;
    gap: var(--space-1);
    min-block-size: var(--control);
  }
  .actuator > [itemprop="inventoryLevel"] {
    grid-column: 2;
  }
  .actuator > button {
    min-inline-size: var(--control);
    padding-inline: var(--space-1);
    border-radius: 0;
  }
  .actions {
    justify-content: end;
    min-block-size: calc(var(--control) + var(--space-3) * 2);
    background: var(--plate);
  }
`;
