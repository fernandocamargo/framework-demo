import { css } from "framework";

export default () => css`
  & {
    color-scheme: light;
    font:
      16px / 1.5 var(--serif),
      serif;
    background-color: var(--bg);
    color: var(--text);
  }
  & {
    display: grid;
    /* One column, never wider than the page: the header's row of pages scrolls inside it. */
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    min-block-size: 100dvh;
  }
  > header {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 0.25rem 0.5rem;
    inline-size: min(80rem, 100%);
    margin-inline: auto;
    padding: 0.5rem clamp(1rem, 4vw, 3rem) 0;
    border-block-end: 4px double var(--text);
  }
  /* The masthead has its own row between the tools and the navigation. */
  > header > h1 {
    order: 99;
    flex-basis: 100%;
    padding-block: 0.75rem 0.6rem;
    border-block-start: 1px solid var(--text);
    text-align: center;
    font-family:
      "Old English Text MT", "Blackmoor LET", "UnifrakturMaguntia", var(--serif);
    font-size: clamp(2.8rem, 8vw, 5.6rem);
    font-weight: 400;
    letter-spacing: 0.01em;
    line-height: 1;
  }
  > header nav .react-aria-Link {
    min-block-size: 0;
    padding: 0 0.25rem;
    border: 0;
    background: none;
    text-decoration: underline;
    &[data-hovered],
    &:not([data-rac]):hover:not([data-disabled]) {
      background: none;
      color: var(--accent);
    }
    /* The page the address shows, underlined twice. */
    &[aria-current="page"] {
      background: none;
      text-decoration: underline double;
    }
  }
  /* While the page changes address, a line sweeps under the masthead. */
  &[aria-busy="true"] > header::after {
    content: "";
    position: absolute;
    inset: auto 0 -4px;
    block-size: 3px;
    background: linear-gradient(var(--accent) 0 0) 0 0 / 30% 100% no-repeat;
    animation: sweep 900ms var(--ease) infinite;
  }
  > main {
    inline-size: min(80rem, 100%);
    padding: 1.5rem clamp(1rem, 4vw, 3rem) 6rem;
  }

  & {
    background:
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0.11 0 0 0 0 0.1 0 0 0 0 0.09 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E"),
      var(--bg);
  }
  > header {
    position: relative;
    inset-block-start: auto;
    background: transparent;
  }
  > header nav {
    order: 100;
    justify-content: center;
  }
`;
