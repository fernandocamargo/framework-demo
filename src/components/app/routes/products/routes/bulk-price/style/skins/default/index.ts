import { css } from "framework";

/* A flow in five steps. The steps stand in a strip of cells, and the step in hand is printed solid. */
export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  > ol {
    display: flex;
    margin: 0;
    padding: 0;
    list-style: none;
    border-block-end: 1px solid var(--line);
    counter-reset: step;
  }
  > ol > li {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    min-inline-size: 0;
    padding: 10px 14px;
    color: var(--dim);
    font: 500 var(--type-caption) / 16px var(--sans);
    white-space: nowrap;
    counter-increment: step;
    &::before {
      content: "0" counter(step);
      font: 400 11px / 16px var(--mono);
    }
    & + li {
      border-inline-start: 1px solid var(--line);
    }
  }
  > ol > li:has(~ [aria-current="step"]) {
    color: var(--ink);
  }
  > ol > [aria-current="step"] {
    background: var(--ink);
    color: var(--sheet);
  }
  > [role="note"] {
    margin: 20px 24px 0;
  }
  fieldset:not([hidden]) {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 16px 20px;
    padding: 20px 24px 24px;
  }
  fieldset > legend {
    float: inline-start;
    grid-column: 1 / -1;
    inline-size: 100%;
    padding: 0;
    color: var(--ink);
    font: 700 var(--type-text) / var(--lh) var(--heading);
  }
  fieldset > :is(output, div) {
    grid-column: 1 / -1;
  }
  /* The problem of the rule lies in the free line under the field that it is about. */
  fieldset:has(> label > input[type="number"]) > label:nth-of-type(1) {
    grid-area: 1 / 1;
  }
  fieldset:has(> label > input[type="number"]) > label:nth-of-type(2),
  fieldset > label + span[id] {
    grid-area: 1 / 2;
  }
  fieldset > label + span[id] {
    align-self: end;
    translate: 0 calc(100% + 5px);
  }
  & > form > fieldset > [data-placeholder-rows] > [data-placeholder-bar] {
    display: block;
    block-size: 44px;
    background: linear-gradient(
      90deg,
      var(--placeholder),
      color-mix(in srgb, var(--placeholder) 85%, var(--ink) 15%),
      var(--placeholder)
    );
    background-size: 200% 100%;
    animation: framework-interim-breathe 2.2s linear infinite;
    border-block-end: 1px solid var(--pencil);
  }
  fieldset > output {
    color: var(--dim);
    font-size: var(--type-caption);
  }
  :is(select, input[type="number"]) {
    inline-size: 100%;
  }
  /* What can be chosen: a ruled list that scrolls inside the sheet. */
  fieldset > div:not([role]) {
    max-block-size: min(20rem, calc(100dvh - 30rem));
    min-block-size: 220px;
    overflow: auto;
    overscroll-behavior: contain;
    border: 1px solid var(--line);
    background: var(--sheet);
  }
  label:has(> input[type="checkbox"]) {
    display: flex;
    align-items: center;
    gap: 12px;
    min-block-size: 44px;
    padding-inline: 12px;
    color: var(--ink);
    font: 500 var(--type-text) / var(--lh) var(--sans);
    cursor: pointer;
    transition: background-color var(--touch) linear;
    & + label {
      border-block-start: 1px solid var(--pencil);
    }
    &:hover {
      background: var(--paper-2);
    }
  }
  input[type="checkbox"] {
    appearance: none;
    flex: none;
    inline-size: 16px;
    block-size: 16px;
    margin: 0;
    border: 1px solid var(--line);
    background: var(--sheet);
    cursor: pointer;
  }
  input[type="checkbox"]:checked {
    background: var(--ink);
    box-shadow: inset 0 0 0 3px var(--sheet);
  }
  input[type="checkbox"]:disabled {
    border-style: dashed;
  }
  > p:not([role]) {
    padding: 20px 24px 14px;
  }
  table thead th {
    border-block: 1px solid var(--line);
  }
  table :is(th, td) {
    padding: 8px 12px;
    text-align: end;
  }
  table :is(th, td):first-child {
    padding-inline-start: 24px;
    text-align: start;
  }
  table :is(th, td):last-child {
    padding-inline-end: 24px;
  }
  table tbody th {
    color: var(--ink);
    font-size: var(--type-text);
    font-weight: 600;
  }
  table td {
    font: 400 13px / var(--lh) var(--mono);
    font-variant-numeric: tabular-nums;
  }
  table td:nth-child(2) {
    color: var(--dim);
    text-decoration: line-through;
    text-decoration-color: var(--pencil);
  }
  table strong {
    font-weight: 600;
  }
  table + [role="note"] {
    margin: 16px 24px;
  }
  /* The question before a large change takes the foot's place. */
  [role="alertdialog"] {
    position: sticky;
    inset-block-end: 0;
    inline-size: auto;
    margin: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    padding: 16px 24px;
    border: 0;
    border-block-start: 1px solid var(--line);
    background: var(--paper);
    color: inherit;
    box-shadow: none;
    > button + button {
      margin-inline-start: -1px;
    }
    > button:first-of-type {
      margin-inline-start: 24px;
    }
    > button:last-of-type:not([data-disabled]) {
      background: var(--ink);
      color: var(--sheet);
      &[data-hovered] {
        background: var(--sheet);
        color: var(--ink);
      }
    }
  }
  /* At work: the measure of what is done is hatched, and it grows. */
  progress {
    appearance: none;
    display: block;
    inline-size: auto;
    block-size: 12px;
    margin: 24px 24px 0;
    border: 1px solid var(--line);
    background: var(--sheet);
  }
  progress::-webkit-progress-bar {
    background: var(--sheet);
  }
  progress::-webkit-progress-value {
    background: var(--hatch) var(--sheet);
    border-inline-end: 1px solid var(--spot);
  }
  progress::-moz-progress-bar {
    background: var(--hatch) var(--sheet);
    border-inline-end: 1px solid var(--spot);
  }
  > output {
    padding: 20px 24px 12px;
    font-weight: 700;
  }
  > ul {
    margin: 16px 0 0;
    padding: 0;
    list-style: none;
    border-block-start: 1px solid var(--line);
  }
  > ul > li {
    padding: 10px 24px;
    font: 400 13px / var(--lh) var(--mono);
    & + li {
      border-block-start: 1px solid var(--pencil);
    }
    > [role="alert"] {
      margin-block-start: 6px;
      font-family: var(--sans);
    }
  }
  @media (width < 48rem) {
    > ol > li {
      display: none;
    }
    > ol > li[aria-current="step"] {
      display: flex;
      font-size: 0;
    }
    > ol > li[aria-current="step"]::before {
      content: attr(aria-label);
      font: 500 var(--type-caption) / 16px var(--sans);
    }
    fieldset:not([hidden]) {
      grid-template-columns: minmax(0, 1fr);
      padding: 16px 16px 28px;
    }
    fieldset:has(> label > input[type="number"]) > label:nth-of-type(2),
    fieldset > label + span[id] {
      grid-area: 2 / 1;
    }
    [role="alertdialog"] {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 12px 0;
      padding: 16px;
      > h3 {
        grid-column: 1 / -1;
      }
      > button:first-of-type {
        margin-inline-start: 0;
      }
    }
    table :is(th, td):first-child {
      padding-inline-start: 16px;
    }
    table :is(th, td):last-child {
      padding-inline-end: 16px;
    }
  }
`;
