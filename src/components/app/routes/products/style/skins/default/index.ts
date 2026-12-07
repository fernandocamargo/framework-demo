import { css } from "framework";

/* The catalogue: a ruled list between the two construction lines. Every rule runs from line to line. */
export default () => css`
  & {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }
  /* The entries are written onto a sheet that is already there: one wash, no assembly. */
  > ul[aria-label] {
    display: grid;
    grid-template-columns:
      40px minmax(0, 1fr) max-content max-content max-content
      max-content;
    column-gap: 20px;
    margin: 0 calc(var(--gutter) * -1);
    padding: 0 var(--gutter);
    list-style: none;
    border-block: 1px solid var(--line);
    transition: opacity var(--sheet-in) var(--ease-arrive);
    @starting-style {
      opacity: 0;
    }
  }
  > section[aria-label] {
    margin-block: 40px;
  }
  > section[aria-label] > a {
    font-weight: 600;
  }
  &[aria-busy="true"] > header {
    display: grid;
    gap: 8px;
    margin-block-end: 132px;
  }
  &[aria-busy="true"] > header > h2 {
    font-size: var(--page-title, 40px);
    letter-spacing: -0.045em;
  }
  &[aria-busy="true"] > header > p {
    color: var(--dim);
    font: 400 var(--type-caption) / 16px var(--mono);
  }
  &[aria-busy="true"] > ul[aria-hidden="true"] {
    margin-inline: calc(var(--gutter) * -1);
  }
  /* Pages: three cells that share their edges. */
  > nav[aria-label] {
    display: flex;
    justify-content: end;
    margin: -1px calc(var(--gutter) * -1) 0;
    font-size: var(--type-caption);
    > * {
      display: flex;
      align-items: center;
      min-block-size: 44px;
      padding-inline: 16px;
      border-inline-start: 1px solid var(--line);
      border-block-end: 1px solid var(--line);
    }
    > a {
      font-weight: 600;
      text-decoration: none;
    }
    > span:not([aria-disabled]) {
      color: var(--dim);
      font-family: var(--mono);
      font-variant-numeric: tabular-nums;
    }
    > span[aria-disabled="true"] {
      color: var(--dim);
      text-decoration: line-through;
      text-decoration-color: var(--pencil);
    }
  }
  @media (width < 48rem) {
    > ul[aria-label] {
      grid-template-columns: 40px minmax(0, 1fr) max-content max-content;
      column-gap: 12px;
    }
    > nav[aria-label] > span:not([aria-disabled]) {
      flex: 1;
      justify-content: center;
      border-inline-start: 0;
    }
  }
  &:not([itemscope]) {
    align-content: start;
  }
  &[aria-busy="true"] > header {
    gap: 10px;
    margin-block-end: 32px;
  }
  &[aria-busy="true"] > header > h2 {
    font-size: var(--type-page);
    line-height: 1;
  }
  &[aria-busy="true"] > ul[aria-hidden="true"] > li {
    display: flex;
    align-items: center;
    min-block-size: 60px;
    block-size: 60px;
    padding-inline: var(--gutter);
  }
  &[aria-busy="true"] > ul[aria-hidden="true"] > li > span {
    inline-size: 26px;
    block-size: 26px;
    border: 1px solid var(--pencil);
  }
  &[aria-busy="true"] > nav {
    block-size: 44px;
    margin-inline: calc(var(--gutter) * -1);
    border-block-end: 1px solid var(--line);
  }
  @media (width < 48rem) {
    &[aria-busy="true"] > header {
      margin-block-end: 76px;
    }
    &[aria-busy="true"] > ul[aria-hidden="true"] > li {
      block-size: 116px;
    }
    &[aria-busy="true"] > ul[aria-hidden="true"] > li > span {
      inline-size: 40px;
      block-size: 40px;
    }
  }
`;
