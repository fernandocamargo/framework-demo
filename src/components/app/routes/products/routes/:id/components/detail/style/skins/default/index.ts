import { css } from "framework";

/* The product's own sheet: a framed specimen stage with contact-strip controls, its price as the
   one large figure, its copy set cleanly beside it, then what people said. */
export default () => css`
  & {
    display: grid;
    grid-template-columns: 296px minmax(0, 1fr);
    grid-template-areas:
      "head head"
      "pictures offer"
      "pictures description"
      "reviews reviews";
    grid-template-rows: auto auto 1fr auto;
  }
  > header {
    grid-area: head;
  }
  > .react-aria-Group {
    grid-area: pictures;
    display: grid;
    align-content: start;
    border-inline-end: 1px solid var(--line);
    background: var(--sheet);
    outline-offset: -2px;
  }
  > .react-aria-Group > figure {
    display: grid;
    margin: 0;
  }
  > .react-aria-Group > figure > div {
    display: flex;
    align-items: center;
    justify-content: center;
    isolation: isolate;
    inline-size: 100%;
    aspect-ratio: 4 / 3;
    padding: 10px;
    background: var(--plate);
    overflow: hidden;
  }
  :root:active-view-transition-type(gallery-next)
    &
    > .react-aria-Group
    > figure
    > div
    > img,
  :root:active-view-transition-type(gallery-prev)
    &
    > .react-aria-Group
    > figure
    > div
    > img {
    view-transition-name: specimen-picture;
  }
  > .react-aria-Group > figure > div > img {
    inline-size: 100%;
    block-size: 100%;
    display: block;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
  > .react-aria-Group > figure > figcaption {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: stretch;
    border-block-start: 1px solid var(--pencil);
    background: var(--sheet);
  }
  > .react-aria-Group > figure > figcaption > output {
    display: flex;
    align-items: center;
    justify-content: center;
    padding-inline: 12px;
    color: var(--dim);
    font-size: var(--type-caption);
  }
  > .react-aria-Group > figure > figcaption > button {
    inline-size: 38px;
    min-block-size: 36px;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--ink);
    font: 400 15px / 1 var(--mono);
    translate: none;
    &:first-child {
      border-inline-end: 1px solid var(--pencil);
    }
    &:last-child {
      border-inline-start: 1px solid var(--pencil);
    }
    &:is(:hover, [data-hovered]) {
      background: var(--ink);
      color: var(--sheet);
    }
    &:is([data-focus-visible], :focus-visible) {
      outline-offset: -3px;
    }
  }
  > .react-aria-Group > ul {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 6px;
    margin: 0;
    padding: 10px 12px;
    list-style: none;
    border-block-start: 1px solid var(--pencil);
    background: var(--sheet);
  }
  > .react-aria-Group > ul > li {
    min-inline-size: 0;
  }
  > .react-aria-Group > ul > li > button {
    display: flex;
    align-items: center;
    justify-content: center;
    isolation: isolate;
    inline-size: 100%;
    max-inline-size: 56px;
    aspect-ratio: 1;
    min-block-size: 38px;
    padding: 2px;
    border: 1px solid var(--pencil);
    background: var(--plate);
    translate: none;
    &:is(:hover, [data-hovered]) {
      border-color: var(--line);
      background: var(--plate);
    }
    &[aria-pressed="true"],
    &[aria-pressed="true"]:is(:hover, [data-hovered]) {
      border-color: var(--ink);
      box-shadow: inset 0 0 0 1px var(--ink);
      background: var(--plate);
    }
    &:is([data-focus-visible], :focus-visible) {
      outline-offset: 1px;
    }
  }
  > .react-aria-Group > ul > li > button > img {
    max-inline-size: 100%;
    max-block-size: 100%;
    inline-size: auto;
    block-size: auto;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
  > [itemprop="offers"] {
    grid-area: offer;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 22px 24px 16px;
    border-block-end: 1px solid var(--pencil);
  }
  [itemprop="price"] {
    font-size: 32px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: -0.04em;
  }
  [itemprop="inventoryLevel"] {
    padding: 2px 0;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
    white-space: nowrap;
  }
  [itemprop="offers"]:has([href="https://schema.org/LimitedAvailability"])
    [itemprop="inventoryLevel"] {
    padding-inline: 6px;
    background: var(--warn-soft);
    color: var(--warn);
    font-weight: 600;
  }
  [itemprop="offers"]:has([href="https://schema.org/OutOfStock"])
    [itemprop="inventoryLevel"] {
    padding-inline: 6px;
    background: var(--danger-soft);
    color: var(--danger);
    font-weight: 600;
  }
  > [itemprop="description"] {
    grid-area: description;
    max-inline-size: 60ch;
    padding: 18px 24px 24px;
    line-height: 1.6;
    text-wrap: pretty;
  }
  > section {
    grid-area: reviews;
  }
  &[aria-busy="true"] > .react-aria-Group > div {
    aspect-ratio: 4 / 3;
    margin: 12px;
  }
  &[aria-busy="true"]
    > :is([data-slot="offer"], [data-slot="description"])
    > [data-placeholder-bar] {
    display: block;
    inline-size: 40%;
    block-size: 1lh;
    background: var(--interim-gradient) !important;
    background-size: 260% 100% !important;
    background-position: 100% 0;
    box-shadow: var(--interim-shadow);
    border-radius: var(--interim-radius);
    animation: framework-interim-breathe 2200ms cubic-bezier(0.25, 0.1, 0.25, 1)
      infinite;
  }
  &[aria-busy="true"] > [data-slot="offer"] {
    grid-area: offer;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 22px 24px 16px;
    border-block-end: 1px solid var(--pencil);
    > span:first-child {
      font-size: 32px;
      line-height: 1;
    }
    > span:last-child {
      padding: 2px 8px;
      font-size: var(--type-caption);
      line-height: 16px;
    }
  }
  &[aria-busy="true"] > [data-slot="description"] {
    grid-area: description;
    display: grid;
    align-content: start;
    gap: 8px;
    padding: 18px 24px 24px;
    > span:last-child {
      inline-size: 72%;
    }
  }
  &[aria-busy="true"] > section {
    padding: 20px 24px 24px;
    border-block-start: 1px solid var(--line);
    > div {
      block-size: 88px;
    }
  }
  &:not(:has(> .react-aria-Group)) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "head" "offer" "description" "reviews";
  }
  @media (pointer: coarse) {
    > .react-aria-Group > figure > figcaption > button {
      inline-size: 44px;
      min-block-size: 44px;
    }
  }
  @media (width < 48rem) {
    & {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas: "head" "pictures" "offer" "description" "reviews";
      grid-template-rows: none;
    }
    > .react-aria-Group {
      border-inline-end: 0;
      border-block-end: 1px solid var(--line);
    }
    > .react-aria-Group > figure > div {
      inline-size: 100%;
      aspect-ratio: auto;
      block-size: 240px;
      padding: 12px;
    }
    &[aria-busy="true"] > .react-aria-Group > div {
      block-size: 240px;
      aspect-ratio: auto;
      margin: 0;
    }
    &[aria-busy="true"] > [data-slot="offer"] {
      padding: 16px;
    }
    &[aria-busy="true"] > [data-slot="description"] {
      padding: 14px 16px 20px;
    }
    > [itemprop="offers"] {
      padding: 16px;
    }
    > [itemprop="description"] {
      padding: 14px 16px 20px;
    }
  }
`;
