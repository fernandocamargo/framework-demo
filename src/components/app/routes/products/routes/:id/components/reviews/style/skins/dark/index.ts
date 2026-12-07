import { css } from "framework";

export default () => css`
  & {
    border-block-start: 1px solid var(--line);
  }
  > h3 {
    padding: 14px 24px;
    font: 700 var(--type-text) / var(--lh) var(--heading);
    > data {
      font: inherit;
      letter-spacing: inherit;
    }
  }
  > ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  > ul > li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      "body score"
      "by score";
    column-gap: 24px;
    align-items: center;
    padding: 12px 24px;
    border-block-start: 1px solid var(--pencil);
  }
  [itemprop="reviewBody"] {
    grid-area: body;
    font-weight: 500;
  }
  li > p:last-child {
    grid-area: by;
    color: var(--dim);
    font-size: var(--type-caption);
    line-height: 16px;
  }
  li > p:last-child time {
    font-size: inherit;
  }
  /* The score: a figure, and five cells of which that many are printed solid. */
  [itemprop="reviewRating"] {
    grid-area: score;
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--dim);
    font: 400 var(--type-caption) / 16px var(--mono);
  }
  meter {
    appearance: none;
    inline-size: 60px;
    block-size: 8px;
    border: 0;
    background: none;
    color: transparent;
    overflow: hidden;
  }
  meter::-webkit-meter-bar {
    block-size: 8px;
    border: 0;
    border-radius: 0;
    background: var(--paper-3);
  }
  meter::-webkit-meter-optimum-value,
  meter::-webkit-meter-suboptimum-value,
  meter::-webkit-meter-even-less-good-value {
    border-radius: 0;
    background: var(--ink);
  }
  meter::-moz-meter-bar {
    border-radius: 0;
    background: var(--ink);
  }
  @supports (-moz-appearance: none) {
    meter {
      background: var(--paper-3);
    }
  }
  &[aria-busy="true"] > h3 {
    color: var(--dim);
    font-weight: 400;
  }
  &[aria-busy="true"] > div {
    block-size: 189px;
    background: repeating-linear-gradient(
      to bottom,
      var(--pencil) 0 1px,
      transparent 1px 63px
    );
  }
  @media (width < 48rem) {
    > h3,
    > ul > li {
      padding-inline: 16px;
    }
  }
  &[aria-label] {
    padding-inline: 24px;
  }
  &[aria-busy="true"] > h3 {
    color: var(--ink);
    font-weight: 700;
  }
  > header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px;
    padding: 14px 24px;
  }
  > header > h3 {
    font: 700 var(--type-text) / var(--lh) var(--heading);
  }
  @media (width < 48rem) {
    > header {
      padding-inline: 16px;
    }
  }
`;
