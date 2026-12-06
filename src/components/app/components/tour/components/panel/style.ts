import { css } from "framework";

export default () => css`
  &:is(aside) {
    position: fixed;
    inset: auto auto 1rem 1rem;
    z-index: 210;
    display: grid;
    gap: 0.6rem;
    inline-size: min(24rem, calc(100vw - 2rem));
    max-block-size: calc(100dvh - 2rem);
    overflow: auto;
    padding: 1rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    color: var(--text);
    box-shadow: 0 1rem 3rem rgb(0 0 0 / 20%);
  }
  &:is(aside) > header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
  }
  h2 {
    margin: 0;
    font-size: 0.95rem;
  }
  h3 {
    font-size: 1.05rem;
  }
  [itemprop="text"] {
    color: var(--muted);
    font-size: 0.92rem;
  }
  progress {
    inline-size: 100%;
    accent-color: var(--accent);
  }
  [role="alert"] {
    color: var(--danger);
  }
  &:is(aside) > menu {
    display: flex;
    justify-content: flex-end;
    gap: 0.4rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`;
