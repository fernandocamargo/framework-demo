import { css } from "framework";

export default () => css`
  & {
    gap: 1rem;
  }
  &[aria-busy="true"] > header h2 {
    font-size: 1.5rem;
    letter-spacing: -0.02em;
  }
  &[aria-busy="true"] > header p {
    color: var(--muted);
  }
  & > ul {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
    overflow: hidden;
  }
  & > p {
    display: grid;
    justify-items: center;
    gap: 0.5rem;
    padding: 3rem 1rem;
    border: 1px dashed var(--border);
    border-radius: var(--radius);
    color: var(--muted);
  }
  nav {
    flex-wrap: wrap;
    color: var(--muted);
    font-size: 0.9rem;
  }
  & > p > a,
  & > nav > a {
    color: var(--accent);
  }
  & {
    color-scheme: dark;
    --accent: #7cdbca;
    --accent-hover: #a3ecdf;
    --surface: #142526;
    --surface-2: #203738;
    --border: #375456;
    --muted: #b2c9c8;
    --text: #edf7f5;
    color: var(--text);
  }
`;
