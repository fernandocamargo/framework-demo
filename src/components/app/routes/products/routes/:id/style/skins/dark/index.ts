import { css } from "framework";

export default () => css`
  > .react-aria-Modal {
    color-scheme: dark;
    --accent: #7cdbca;
    --accent-hover: #a3ecdf;
    --surface: #142526;
    --surface-2: #203738;
    --border: #375456;
    --muted: #b2c9c8;
    --text: #edf7f5;
    --ring: 0 0 0 2px var(--surface), 0 0 0 4px var(--accent);
    color: var(--text);
  }
`;
