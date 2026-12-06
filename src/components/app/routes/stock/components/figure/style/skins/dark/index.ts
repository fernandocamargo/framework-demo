import { css } from "framework";

export default () => css`
  & {
    color-scheme: dark;
    color: var(--text);
    --accent: #7cdbca;
    --accent-hover: #a3ecdf;
    --surface: #142526;
    --surface-2: #203738;
    --border: #375456;
    --muted: #b2c9c8;
    --text: #edf7f5;
  }

  dd {
    font-size: 1.35rem;
  }
  & {
    display: grid;
    gap: 0.25rem;
    padding: 0.85rem 1rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
  }
  dt {
    color: var(--muted);
    font-size: 0.8rem;
  }
`;
