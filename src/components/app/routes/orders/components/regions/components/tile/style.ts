import { rules } from "@/components/app/routes/orders/components/regions/helpers/grid";
import { css } from "framework";

export default () => css`
  ${rules.replaceAll("li:has", "&:has")}

  &:has([itemprop="alternateName"][title="Unknown"]) {
    grid-row: 9;
    grid-column: 1 / -1;
  }
  & {
    min-inline-size: 0;
  }
  a {
    position: relative;
    isolation: isolate;
    display: grid;
    align-content: center;
    justify-items: center;
    block-size: 100%;
    overflow: hidden;
    background: var(--surface);
    color: var(--text);
    text-decoration: none;
    &:focus-visible {
      outline: 2px solid var(--accent);
    }
  }
  a [itemprop="observationAbout"]::before {
    content: none;
  }
  abbr {
    font-weight: 500;
    text-decoration: none;
  }
  data {
    color: var(--muted);
  }
  meter {
    position: absolute;
    inset: 0;
    z-index: -1;
    appearance: none;
    inline-size: 100%;
    block-size: 100%;
    border: 0;
    background: none;
    &::-webkit-meter-inner-element {
      grid-template-rows: 0 1fr 0;
    }
    &::-webkit-meter-bar {
      block-size: 100%;
      border: 0;
      background: transparent;
    }
    &::-webkit-meter-optimum-value {
      block-size: 100%;
    }
    &::-webkit-meter-suboptimum-value {
      block-size: 100%;
    }
    &::-webkit-meter-even-less-good-value {
      block-size: 100%;
    }
  }
`;
