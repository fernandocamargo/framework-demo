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

  h2 {
    font-size: 1.5rem;
    letter-spacing: -0.02em;
  }

  p {
    color: var(--muted);
  }
`;
