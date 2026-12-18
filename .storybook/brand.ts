import { createTheme } from "@everything-dies/death-by-a-thousand-cuts/storybook/manager";

import { palette } from "./palette.ts";

export const brandMark = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="176" height="26" viewBox="0 0 176 26" fill="none">' +
    '<rect x="1" y="4" width="18" height="18" fill="#1b1a16"/>' +
    '<rect x="12" y="4" width="7" height="7" fill="#ff5a00"/>' +
    '<text x="27" y="17.5" fill="#1b1a16" font-family="Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif" font-size="13.5" font-weight="700" letter-spacing="-0.02em">Stockroom</text>' +
    '<text x="101" y="17.5" fill="#635d52" font-family="IBM Plex Mono, ui-monospace, Menlo, monospace" font-size="10.5" font-weight="500" letter-spacing="0.06em">WORKSHOP</text>' +
    "</svg>",
)}`;

export const theme = createTheme({
  brandImage: brandMark,
  brandTitle: "Stockroom Workshop",
  brandUrl: "../",
  palette,
});
